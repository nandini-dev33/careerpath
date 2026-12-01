from datetime import datetime
from pydantic import BaseModel, ConfigDict, EmailStr, Field

class SignupIn(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    role: str = "student"
    institution: str = ""
    class_name: str = ""
    roll_no: str = ""

class LoginIn(BaseModel):
    email: EmailStr
    password: str
    role: str | None = None

class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    email: EmailStr
    role: str
    institution: str
    class_name: str
    roll_no: str

class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut

class CareerChoiceIn(BaseModel):
    career_id: str
    slot: str

class ModuleIn(BaseModel):
    module_id: str

class ResultIn(BaseModel):
    assessment_id: str
    career_id: str | None = None
    title: str
    score: int = Field(ge=0)
    total: int = Field(gt=0)
    source: str = "assessment"

class ResultOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    assessment_id: str
    career_id: str | None
    title: str
    score: int
    total: int
    source: str
    created_at: datetime
