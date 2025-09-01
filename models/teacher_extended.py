from beanie import Document
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class Teacher(Document):
    user_id: str
    employee_id: str
    specialization: List[str]
    experience_years: int
    phone: str
    address: str
    salary: float
    coaching_center_id: str
    qualification: str
    bio: Optional[str] = ""
    rating: float = 0.0
    student_count: int = 0
    is_active: bool = True
    created_at: datetime = datetime.utcnow()
    
    class Settings:
        name = "teachers"

class TeacherCreate(BaseModel):
    user_id: str
    employee_id: str
    specialization: List[str]
    experience_years: int
    phone: str
    address: str
    salary: float
    coaching_center_id: str
    qualification: str
    bio: Optional[str] = ""

class TeacherUpdate(BaseModel):
    specialization: Optional[List[str]] = None
    experience_years: Optional[int] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    salary: Optional[float] = None
    qualification: Optional[str] = None
    bio: Optional[str] = None
    rating: Optional[float] = None
    student_count: Optional[int] = None
    is_active: Optional[bool] = None

class TeacherResponse(BaseModel):
    id: str
    user_id: str
    employee_id: str
    specialization: List[str]
    experience_years: int
    phone: str
    address: str
    salary: float
    coaching_center_id: str
    qualification: str
    bio: str
    rating: float
    student_count: int
    is_active: bool
    created_at: datetime