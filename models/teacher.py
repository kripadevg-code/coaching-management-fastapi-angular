
from beanie import Document
from pydantic import BaseModel, validator
from typing import Optional, List
from datetime import datetime
from utils.validators import validate_email, validate_phone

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
    
    @validator('phone')
    def validate_phone_format(cls, v):
        if not validate_phone(v):
            raise ValueError('Invalid phone number format')
        return v
    
    @validator('experience_years')
    def validate_experience(cls, v):
        if v < 0 or v > 50:
            raise ValueError('Experience years must be between 0 and 50')
        return v
    
    @validator('salary')
    def validate_salary(cls, v):
        if v < 0:
            raise ValueError('Salary must be positive')
        return v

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
