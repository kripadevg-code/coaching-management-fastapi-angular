from beanie import Document
from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class Student(Document):
    user_id: str
    student_id: str  # always required in DB
    date_of_birth: datetime
    phone: str
    address: str
    guardian_name: str
    guardian_phone: str
    coaching_center_id: str
    created_at: datetime = datetime.utcnow()
    
    class Settings:
        name = "students"

class StudentEnrollment(Document):
    student_id: str
    batch_id: str
    enrollment_date: datetime
    status: str = "active"  # active, completed, dropped
    created_at: datetime = datetime.utcnow()
    
    class Settings:
        name = "student_enrollments"

class StudentCreate(BaseModel):
    user_id: str
    student_id: Optional[str] = None
    date_of_birth: datetime
    phone: str
    address: str
    guardian_name: str
    guardian_phone: str
    coaching_center_id: str

class StudentEnrollmentCreate(BaseModel):
    student_id: str
    batch_id: str

class StudentResponse(BaseModel):
    id: str
    user_id: str
    student_id: str
    date_of_birth: datetime
    phone: str
    address: str
    guardian_name: str
    guardian_phone: str
    coaching_center_id: str
    created_at: datetime
