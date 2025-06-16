
from beanie import Document
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime, time

class Course(Document):
    name: str
    description: Optional[str] = None
    duration_months: int
    fee: float
    coaching_center_id: str
    is_active: bool = True
    created_at: datetime = datetime.utcnow()
    
    class Settings:
        name = "courses"

class Batch(Document):
    name: str
    course_id: str
    teacher_id: str
    start_date: datetime
    end_date: datetime
    schedule: List[dict]  # [{"day": "monday", "start_time": "09:00", "end_time": "11:00"}]
    max_students: int
    current_students: int = 0
    is_active: bool = True
    created_at: datetime = datetime.utcnow()
    
    class Settings:
        name = "batches"

class CourseCreate(BaseModel):
    name: str
    description: Optional[str] = None
    duration_months: int
    fee: float
    coaching_center_id: str

class BatchCreate(BaseModel):
    name: str
    course_id: str
    teacher_id: str
    start_date: datetime
    end_date: datetime
    schedule: List[dict]
    max_students: int

class CourseResponse(BaseModel):
    id: str
    name: str
    description: Optional[str]
    duration_months: int
    fee: float
    coaching_center_id: str
    is_active: bool
    created_at: datetime

class BatchResponse(BaseModel):
    id: str
    name: str
    course_id: str
    teacher_id: str
    start_date: datetime
    end_date: datetime
    schedule: List[dict]
    max_students: int
    current_students: int
    is_active: bool
    created_at: datetime
