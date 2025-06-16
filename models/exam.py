
from beanie import Document
from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class Exam(Document):
    title: str
    description: Optional[str] = None
    batch_id: str
    exam_date: datetime
    duration_minutes: int
    total_marks: float
    passing_marks: float
    created_by: str  # teacher_id
    created_at: datetime = datetime.utcnow()
    
    class Settings:
        name = "exams"

class ExamResult(Document):
    exam_id: str
    student_id: str
    marks_obtained: float
    percentage: float
    grade: str
    remarks: Optional[str] = None
    created_at: datetime = datetime.utcnow()
    
    class Settings:
        name = "exam_results"

class ExamCreate(BaseModel):
    title: str
    description: Optional[str] = None
    batch_id: str
    exam_date: datetime
    duration_minutes: int
    total_marks: float
    passing_marks: float

class ExamResultCreate(BaseModel):
    exam_id: str
    student_id: str
    marks_obtained: float

class ExamResponse(BaseModel):
    id: str
    title: str
    description: Optional[str]
    batch_id: str
    exam_date: datetime
    duration_minutes: int
    total_marks: float
    passing_marks: float
    created_by: str
    created_at: datetime

class ExamResultResponse(BaseModel):
    id: str
    exam_id: str
    student_id: str
    marks_obtained: float
    percentage: float
    grade: str
    remarks: Optional[str]
    created_at: datetime
