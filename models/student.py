from beanie import Document
from pydantic import BaseModel
from typing import Optional, List, Dict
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
    avatar: Optional[str] = None
    notes: Optional[List[str]] = []
    parent_name: Optional[str] = None
    parent_phone: Optional[str] = None
    emergency_contact: Optional[str] = None
    status: Optional[str] = "pending"
    enrolled_date: Optional[datetime] = None
    course_id: Optional[str] = None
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
    avatar: Optional[str] = None
    notes: Optional[List[str]] = []
    parent_name: Optional[str] = None
    parent_phone: Optional[str] = None
    emergency_contact: Optional[str] = None
    status: Optional[str] = "pending"
    enrolled_date: Optional[datetime] = None
    course_id: Optional[str] = None

class StudentEnrollmentCreate(BaseModel):
    student_id: str
    batch_id: str

class StudentResponse(BaseModel):
    id: str
    user_id: str
    student_id: str
    name: Optional[str]
    email: Optional[str]
    avatar: Optional[str]
    course: Optional[str]
    status: Optional[str]
    enrolledDate: Optional[datetime]
    date_of_birth: datetime
    phone: str
    address: str
    parentName: Optional[str]
    parentPhone: Optional[str]
    emergencyContact: Optional[str]
    guardian_name: str
    guardian_phone: str
    coaching_center_id: str
    created_at: datetime
    fees: Optional[Dict] = None
    performance: Optional[Dict] = None
    notes: Optional[List[str]] = []
