
from beanie import Document
from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class Attendance(Document):
    student_id: str
    batch_id: str
    date: datetime
    is_present: bool
    remarks: Optional[str] = None
    marked_by: str  # teacher_id
    created_at: datetime = datetime.utcnow()
    
    class Settings:
        name = "attendance"

class AttendanceCreate(BaseModel):
    student_id: str
    batch_id: str
    date: datetime
    is_present: bool
    remarks: Optional[str] = None

class AttendanceResponse(BaseModel):
    id: str
    student_id: str
    batch_id: str
    date: datetime
    is_present: bool
    remarks: Optional[str]
    marked_by: str
    created_at: datetime
