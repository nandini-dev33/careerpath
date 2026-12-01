import os
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import select, func
from .database import Base, engine, get_db
from . import models, schemas
from .security import hash_password, verify_password, create_access_token, get_current_user

Base.metadata.create_all(bind=engine)
app = FastAPI(title="CareerPath API", version="1.0.0", description="Backend for the Student Career & Skill Path Guidance System")
origins = [x.strip() for x in os.getenv("FRONTEND_ORIGINS", "http://localhost:3000").split(",") if x.strip()]
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

@app.get("/")
def root():
    return {"name": "CareerPath API", "status": "running", "docs": "/docs"}

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/api/auth/signup", response_model=schemas.TokenOut, status_code=201)
def signup(payload: schemas.SignupIn, db: Session = Depends(get_db)):
    email = payload.email.lower()
    if payload.role not in {"student", "invigilator"}:
        raise HTTPException(422, "Role must be student or invigilator")
    if payload.role == "invigilator":
        raise HTTPException(403, "Invigilator accounts must be created by the institution administrator")
    if db.scalar(select(models.User).where(models.User.email == email)):
        raise HTTPException(409, "An account with this email already exists")
    user = models.User(name=payload.name.strip(), email=email, password_hash=hash_password(payload.password), role=payload.role, institution=payload.institution, class_name=payload.class_name, roll_no=payload.roll_no)
    db.add(user); db.commit(); db.refresh(user)
    return {"access_token": create_access_token(user.id), "user": user}

@app.post("/api/auth/login", response_model=schemas.TokenOut)
def login(payload: schemas.LoginIn, db: Session = Depends(get_db)):
    user = db.scalar(select(models.User).where(models.User.email == payload.email.lower()))
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(401, "Invalid email or password")
    if payload.role and payload.role != user.role:
        raise HTTPException(403, f"This account is registered as {user.role}")
    return {"access_token": create_access_token(user.id), "user": user}

@app.get("/api/auth/me", response_model=schemas.UserOut)
def me(user: models.User = Depends(get_current_user)):
    return user

@app.get("/api/student/state")
def student_state(user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    if user.role != "student": raise HTTPException(403, "Student access only")
    choices = db.scalars(select(models.CareerChoice).where(models.CareerChoice.user_id == user.id)).all()
    modules = db.scalars(select(models.CompletedModule).where(models.CompletedModule.user_id == user.id)).all()
    results = db.scalars(select(models.AssessmentResult).where(models.AssessmentResult.user_id == user.id).order_by(models.AssessmentResult.created_at.desc())).all()
    return {"careers": [{"career_id": c.career_id, "slot": c.slot} for c in choices], "completed_modules": [{"module_id": m.module_id, "completed_at": m.completed_at} for m in modules], "results": [schemas.ResultOut.model_validate(r).model_dump(mode="json") for r in results]}

@app.put("/api/student/careers", status_code=200)
def save_career(payload: schemas.CareerChoiceIn, user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    if user.role != "student": raise HTTPException(403, "Student access only")
    if payload.slot not in {"primary", "exploration"}: raise HTTPException(422, "Slot must be primary or exploration")
    other_slot = "exploration" if payload.slot == "primary" else "primary"
    other = db.scalar(select(models.CareerChoice).where(models.CareerChoice.user_id == user.id, models.CareerChoice.slot == other_slot))
    if other and other.career_id == payload.career_id: raise HTTPException(409, "Choose two different career paths")
    item = db.scalar(select(models.CareerChoice).where(models.CareerChoice.user_id == user.id, models.CareerChoice.slot == payload.slot))
    if item: item.career_id = payload.career_id
    else: db.add(models.CareerChoice(user_id=user.id, career_id=payload.career_id, slot=payload.slot))
    db.commit()
    return {"message": "Career path saved", "career_id": payload.career_id, "slot": payload.slot}


@app.delete("/api/student/careers/{slot}")
def clear_career(slot: str, user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    if user.role != "student": raise HTTPException(403, "Student access only")
    if slot not in {"primary", "exploration"}: raise HTTPException(422, "Slot must be primary or exploration")
    item = db.scalar(select(models.CareerChoice).where(models.CareerChoice.user_id == user.id, models.CareerChoice.slot == slot))
    if item:
        db.delete(item); db.commit()
    return {"message": "Career path cleared"}

@app.delete("/api/student/modules/{module_id}")
def uncomplete_module(module_id: str, user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    if user.role != "student": raise HTTPException(403, "Student access only")
    item = db.scalar(select(models.CompletedModule).where(models.CompletedModule.user_id == user.id, models.CompletedModule.module_id == module_id))
    if item:
        db.delete(item); db.commit()
    return {"message": "Module marked incomplete"}

@app.post("/api/student/modules/complete")
def complete_module(payload: schemas.ModuleIn, user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    if user.role != "student": raise HTTPException(403, "Student access only")
    item = db.scalar(select(models.CompletedModule).where(models.CompletedModule.user_id == user.id, models.CompletedModule.module_id == payload.module_id))
    if not item: db.add(models.CompletedModule(user_id=user.id, module_id=payload.module_id)); db.commit()
    return {"message": "Module marked complete"}

@app.post("/api/student/results", response_model=schemas.ResultOut, status_code=201)
def save_result(payload: schemas.ResultIn, user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    if user.role != "student": raise HTTPException(403, "Student access only")
    if payload.score > payload.total: raise HTTPException(422, "Score cannot exceed total questions")
    result = models.AssessmentResult(user_id=user.id, **payload.model_dump())
    db.add(result); db.commit(); db.refresh(result)
    return result

@app.get("/api/invigilator/overview")
def invigilator_overview(user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    if user.role != "invigilator": raise HTTPException(403, "Invigilator access only")
    students = db.scalars(select(models.User).where(models.User.role == "student", models.User.class_name == user.class_name, models.User.institution == user.institution)).all()
    ids = [s.id for s in students]
    results = db.scalars(select(models.AssessmentResult).where(models.AssessmentResult.user_id.in_(ids))).all() if ids else []
    completed = db.scalars(select(models.CompletedModule).where(models.CompletedModule.user_id.in_(ids))).all() if ids else []
    return {"class_name": user.class_name, "student_count": len(students), "students": [{"id": s.id, "name": s.name, "email": s.email, "roll_no": s.roll_no, "assessment_count": sum(1 for r in results if r.user_id == s.id), "completed_modules": sum(1 for m in completed if m.user_id == s.id)} for s in students]}
