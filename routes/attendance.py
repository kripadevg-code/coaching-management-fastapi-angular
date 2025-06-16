
from fastapi import APIRouter, Depends, HTTPException
from typing import List
from models.attendance import Attendance, AttendanceCreate, AttendanceResponse
from models.user import User
from routes.auth import get_current_user

router = APIRouter()

@router.post("/", response_model=AttendanceResponse)
async def mark_attendance(
    attendance_data: AttendanceCreate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role not in ["admin", "teacher"]:
        raise HTTPException(status_code=403, detail="Only admins and teachers can mark attendance")
    
    attendance = Attendance(
        **attendance_data.dict(),
        marked_by=str(current_user.id)
    )
    await attendance.insert()
    
    return AttendanceResponse(
        id=str(attendance.id),
        **attendance_data.dict(),
        marked_by=str(current_user.id),
        created_at=attendance.created_at
    )

@router.get("/student/{student_id}", response_model=List[AttendanceResponse])
async def get_student_attendance(
    student_id: str,
    current_user: User = Depends(get_current_user)
):
    attendance_records = await Attendance.find(Attendance.student_id == student_id).to_list()
    return [
        AttendanceResponse(
            id=str(record.id),
            student_id=record.student_id,
            batch_id=record.batch_id,
            date=record.date,
            is_present=record.is_present,
            remarks=record.remarks,
            marked_by=record.marked_by,
            created_at=record.created_at
        )
        for record in attendance_records
    ]

@router.get("/batch/{batch_id}", response_model=List[AttendanceResponse])
async def get_batch_attendance(
    batch_id: str,
    current_user: User = Depends(get_current_user)
):
    attendance_records = await Attendance.find(Attendance.batch_id == batch_id).to_list()
    return [
        AttendanceResponse(
            id=str(record.id),
            student_id=record.student_id,
            batch_id=record.batch_id,
            date=record.date,
            is_present=record.is_present,
            remarks=record.remarks,
            marked_by=record.marked_by,
            created_at=record.created_at
        )
        for record in attendance_records
    ]
