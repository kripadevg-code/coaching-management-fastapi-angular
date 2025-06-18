from fastapi import APIRouter, Depends, HTTPException
from typing import List
from models.course import Batch, BatchCreate, BatchResponse
from models.user import User
from routes.auth import get_current_user
from bson import ObjectId

router = APIRouter()

@router.post("/", response_model=BatchResponse)
async def create_batch(
    batch_data: BatchCreate,
    current_user: User = Depends(get_current_user)
):
    """Create a new batch"""
    if current_user.role not in ["admin", "teacher"]:
        raise HTTPException(status_code=403, detail="Only admins and teachers can create batches")
    
    batch = Batch(**batch_data.dict())
    await batch.insert()
    
    return BatchResponse(
        id=str(batch.id),
        name=batch.name,
        course_id=batch.course_id,
        teacher_id=batch.teacher_id,
        start_date=batch.start_date,
        end_date=batch.end_date,
        schedule=batch.schedule,
        max_students=batch.max_students,
        current_students=batch.current_students,
        is_active=batch.is_active,
        created_at=batch.created_at
    )

@router.get("/", response_model=List[BatchResponse])
async def get_batches(current_user: User = Depends(get_current_user)):
    """Get all batches"""
    batches = await Batch.find_all().to_list()
    return [
        BatchResponse(
            id=str(batch.id),
            name=batch.name,
            course_id=batch.course_id,
            teacher_id=batch.teacher_id,
            start_date=batch.start_date,
            end_date=batch.end_date,
            schedule=batch.schedule,
            max_students=batch.max_students,
            current_students=batch.current_students,
            is_active=batch.is_active,
            created_at=batch.created_at
        )
        for batch in batches
    ]

@router.get("/{batch_id}", response_model=BatchResponse)
async def get_batch(
    batch_id: str,
    current_user: User = Depends(get_current_user)
):
    """Get a specific batch by ID"""
    batch = await Batch.get(batch_id)
    if not batch:
        raise HTTPException(status_code=404, detail="Batch not found")
    
    return BatchResponse(
        id=str(batch.id),
        name=batch.name,
        course_id=batch.course_id,
        teacher_id=batch.teacher_id,
        start_date=batch.start_date,
        end_date=batch.end_date,
        schedule=batch.schedule,
        max_students=batch.max_students,
        current_students=batch.current_students,
        is_active=batch.is_active,
        created_at=batch.created_at
    )

@router.put("/{batch_id}", response_model=BatchResponse)
async def update_batch(
    batch_id: str,
    batch_data: BatchCreate,
    current_user: User = Depends(get_current_user)
):
    """Update a batch"""
    if current_user.role not in ["admin", "teacher"]:
        raise HTTPException(status_code=403, detail="Only admins and teachers can update batches")
    
    batch = await Batch.get(batch_id)
    if not batch:
        raise HTTPException(status_code=404, detail="Batch not found")
    
    # Update batch fields
    for field, value in batch_data.dict().items():
        setattr(batch, field, value)
    
    await batch.save()
    
    return BatchResponse(
        id=str(batch.id),
        name=batch.name,
        course_id=batch.course_id,
        teacher_id=batch.teacher_id,
        start_date=batch.start_date,
        end_date=batch.end_date,
        schedule=batch.schedule,
        max_students=batch.max_students,
        current_students=batch.current_students,
        is_active=batch.is_active,
        created_at=batch.created_at
    )

@router.delete("/{batch_id}")
async def delete_batch(
    batch_id: str,
    current_user: User = Depends(get_current_user)
):
    """Delete a batch"""
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can delete batches")
    
    batch = await Batch.get(batch_id)
    if not batch:
        raise HTTPException(status_code=404, detail="Batch not found")
    
    await batch.delete()
    return {"message": "Batch deleted successfully"}

@router.get("/course/{course_id}", response_model=List[BatchResponse])
async def get_batches_by_course(
    course_id: str,
    current_user: User = Depends(get_current_user)
):
    """Get all batches for a specific course"""
    batches = await Batch.find(Batch.course_id == course_id).to_list()
    return [
        BatchResponse(
            id=str(batch.id),
            name=batch.name,
            course_id=batch.course_id,
            teacher_id=batch.teacher_id,
            start_date=batch.start_date,
            end_date=batch.end_date,
            schedule=batch.schedule,
            max_students=batch.max_students,
            current_students=batch.current_students,
            is_active=batch.is_active,
            created_at=batch.created_at
        )
        for batch in batches
    ]

@router.get("/teacher/{teacher_id}", response_model=List[BatchResponse])
async def get_batches_by_teacher(
    teacher_id: str,
    current_user: User = Depends(get_current_user)
):
    """Get all batches for a specific teacher"""
    batches = await Batch.find(Batch.teacher_id == teacher_id).to_list()
    return [
        BatchResponse(
            id=str(batch.id),
            name=batch.name,
            course_id=batch.course_id,
            teacher_id=batch.teacher_id,
            start_date=batch.start_date,
            end_date=batch.end_date,
            schedule=batch.schedule,
            max_students=batch.max_students,
            current_students=batch.current_students,
            is_active=batch.is_active,
            created_at=batch.created_at
        )
        for batch in batches
    ] 