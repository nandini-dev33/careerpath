from datetime import datetime, timezone
from sqlalchemy import Boolean, DateTime, ForeignKey, Integer, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
from .database import Base

def now_utc():
    return datetime.now(timezone.utc)

class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(120))
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    role: Mapped[str] = mapped_column(String(20), default="student")
    institution: Mapped[str] = mapped_column(String(180), default="")
    class_name: Mapped[str] = mapped_column(String(100), default="")
    roll_no: Mapped[str] = mapped_column(String(50), default="")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now_utc)
    career_choices: Mapped[list["CareerChoice"]] = relationship(back_populates="user", cascade="all, delete-orphan")
    results: Mapped[list["AssessmentResult"]] = relationship(back_populates="user", cascade="all, delete-orphan")

class CareerChoice(Base):
    __tablename__ = "career_choices"
    __table_args__ = (UniqueConstraint("user_id", "slot", name="uq_user_career_slot"),)
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    career_id: Mapped[str] = mapped_column(String(80))
    slot: Mapped[str] = mapped_column(String(20))
    selected_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now_utc)
    user: Mapped[User] = relationship(back_populates="career_choices")

class CompletedModule(Base):
    __tablename__ = "completed_modules"
    __table_args__ = (UniqueConstraint("user_id", "module_id", name="uq_user_module"),)
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    module_id: Mapped[str] = mapped_column(String(120))
    completed_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now_utc)

class AssessmentResult(Base):
    __tablename__ = "assessment_results"
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    assessment_id: Mapped[str] = mapped_column(String(120))
    career_id: Mapped[str | None] = mapped_column(String(80), nullable=True)
    title: Mapped[str] = mapped_column(String(180))
    score: Mapped[int] = mapped_column(Integer)
    total: Mapped[int] = mapped_column(Integer)
    source: Mapped[str] = mapped_column(String(30), default="assessment")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now_utc)

class ClassMembership(Base):
    __tablename__ = "class_memberships"
    id: Mapped[int] = mapped_column(primary_key=True)
    invigilator_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    student_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
