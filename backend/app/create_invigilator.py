"""Create an institution-authorized invigilator account.

Run from backend/: python create_invigilator.py
This is an operator-only command; never expose it as a public API endpoint.
"""
from getpass import getpass
from sqlalchemy import select
from app.database import Base, engine, SessionLocal
from app.models import User
from app.security import hash_password

Base.metadata.create_all(bind=engine)
name = input('Invigilator full name: ').strip()
email = input('Institution email: ').strip().lower()
institution = input('Institution: ').strip()
class_name = input('Assigned class/section: ').strip()
password = getpass('Temporary password (min 8 characters): ')
if len(name) < 2 or '@' not in email or not institution or not class_name or len(password) < 8:
    raise SystemExit('Please provide valid details; password must be at least 8 characters.')
with SessionLocal() as db:
    if db.scalar(select(User).where(User.email == email)):
        raise SystemExit('An account with this email already exists.')
    user = User(name=name, email=email, password_hash=hash_password(password), role='invigilator', institution=institution, class_name=class_name)
    db.add(user)
    db.commit()
print(f'Created invigilator account for {email}. Keep the temporary password private.')
