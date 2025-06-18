from fastapi import APIRouter, Depends, HTTPException
from typing import List
from models.student import StudentEnrollment, StudentEnrollmentCreate
from models.user import User
from models.course import Batch
from routes.auth import get_current_user
from datetime import datetime

router = APIRouter()

@router.post("/", response_model=dict)
async def create_enrollment(
    enrollment_data: StudentEnrollmentCreate,
    current_user: User = Depends(get_current_user)
):
    """Enroll a student in a batch"""
    if current_user.role not in ["admin", "teacher"]:
        raise HTTPException(status_code=403, detail="Only admins and teachers can create enrollments")
    
    # Check if batch exists and has capacity
    batch = await Batch.get(enrollment_data.batch_id)
    if not batch:
        raise HTTPException(status_code=404, detail="Batch not found")
    
    if batch.current_students >= batch.max_students:
        raise HTTPException(status_code=400, detail="Batch is full")
    
    # Check if student is already enrolled in this batch
    existing_enrollment = await StudentEnrollment.find_one({
        "student_id": enrollment_data.student_id,
        "batch_id": enrollment_data.batch_id,
        "status": "active"
    })
    
    if existing_enrollment:
        raise HTTPException(status_code=400, detail="Student is already enrolled in this batch")
    
    # Create enrollment
    enrollment = StudentEnrollment(
        student_id=enrollment_data.student_id,
        batch_id=enrollment_data.batch_id,
        enrollment_date=datetime.utcnow(),
        status="active"
    )
    await enrollment.insert()
    
    # Update batch student count
    batch.current_students += 1
    await batch.save()
    
    return {
        "id": str(enrollment.id),
        "student_id": enrollment.student_id,
        "batch_id": enrollment.batch_id,
        "enrollment_date": enrollment.enrollment_date,
        "status": enrollment.status,
        "created_at": enrollment.created_at
    }

@router.get("/", response_model=List[dict])
async def get_enrollments(current_user: User = Depends(get_current_user)):
    """Get all enrollments"""
    enrollments = await StudentEnrollment.find_all().to_list()
    return [
        {
            "id": str(enrollment.id),
            "student_id": enrollment.student_id,
            "batch_id": enrollment.batch_id,
            "enrollment_date": enrollment.enrollment_date,
            "status": enrollment.status,
            "created_at": enrollment.created_at
        }
        for enrollment in enrollments
    ]

@router.get("/student/{student_id}", response_model=List[dict])
async def get_student_enrollments(
    student_id: str,
    current_user: User = Depends(get_current_user)
):
    """Get all enrollments for a specific student"""
    enrollments = await StudentEnrollment.find(StudentEnrollment.student_id == student_id).to_list()
    return [
        {
            "id": str(enrollment.id),
            "student_id": enrollment.student_id,
            "batch_id": enrollment.batch_id,
            "enrollment_date": enrollment.enrollment_date,
            "status": enrollment.status,
            "created_at": enrollment.created_at
        }
        for enrollment in enrollments
    ]

@router.get("/batch/{batch_id}", response_model=List[dict])
async def get_batch_enrollments(
    batch_id: str,
    current_user: User = Depends(get_current_user)
):
    """Get all enrollments for a specific batch"""
    enrollments = await StudentEnrollment.find(StudentEnrollment.batch_id == batch_id).to_list()
    return [
        {
            "id": str(enrollment.id),
            "student_id": enrollment.student_id,
            "batch_id": enrollment.batch_id,
            "enrollment_date": enrollment.enrollment_date,
            "status": enrollment.status,
            "created_at": enrollment.created_at
        }
        for enrollment in enrollments
    ]

@router.put("/{enrollment_id}/status")
async def update_enrollment_status(
    enrollment_id: str,
    status: str,
    current_user: User = Depends(get_current_user)
):
    """Update enrollment status (active, completed, dropped)"""
    if current_user.role not in ["admin", "teacher"]:
        raise HTTPException(status_code=403, detail="Only admins and teachers can update enrollments")
    
    if status not in ["active", "completed", "dropped"]:
        raise HTTPException(status_code=400, detail="Invalid status")
    
    enrollment = await StudentEnrollment.get(enrollment_id)
    if not enrollment:
        raise HTTPException(status_code=404, detail="Enrollment not found")
    
    old_status = enrollment.status
    enrollment.status = status
    await enrollment.save()
    
    # Update batch student count if status changed from active
    if old_status == "active" and status != "active":
        batch = await Batch.get(enrollment.batch_id)
        if batch and batch.current_students > 0:
            batch.current_students -= 1
            await batch.save()
    elif old_status != "active" and status == "active":
        batch = await Batch.get(enrollment.batch_id)
        if batch and batch.current_students < batch.max_students:
            batch.current_students += 1
            await batch.save()
    
    return {
        "id": str(enrollment.id),
        "student_id": enrollment.student_id,
        "batch_id": enrollment.batch_id,
        "enrollment_date": enrollment.enrollment_date,
        "status": enrollment.status,
        "created_at": enrollment.created_at
    }

@router.delete("/{enrollment_id}")
async def delete_enrollment(
    enrollment_id: str,
    current_user: User = Depends(get_current_user)
):
    """Delete an enrollment"""
    if current_user.role not in ["admin", "teacher"]:
        raise HTTPException(status_code=403, detail="Only admins and teachers can delete enrollments")
    
    enrollment = await StudentEnrollment.get(enrollment_id)
    if not enrollment:
        raise HTTPException(status_code=404, detail="Enrollment not found")
    
    # Update batch student count if enrollment was active
    if enrollment.status == "active":
        batch = await Batch.get(enrollment.batch_id)
        if batch and batch.current_students > 0:
            batch.current_students -= 1
            await batch.save()
    
    await enrollment.delete()
    return {"message": "Enrollment deleted successfully"} 