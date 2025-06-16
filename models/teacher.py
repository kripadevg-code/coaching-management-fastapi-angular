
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
    is_active: bool
    created_at: datetime
