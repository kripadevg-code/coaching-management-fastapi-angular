
from fastapi import APIRouter, Depends, HTTPException
from typing import List
from models.course import Course, Batch, CourseCreate, BatchCreate, CourseResponse, BatchResponse
from models.user import User
from routes.auth import get_current_user

router = APIRouter()

@router.post("/", response_model=CourseResponse)
async def create_course(
    course_data: CourseCreate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role not in ["admin", "teacher"]:
        raise HTTPException(status_code=403, detail="Insufficient permissions")
    
    course = Course(**course_data.dict())
    await course.insert()
    
    return CourseResponse(
        id=str(course.id),
        **course_data.dict(),
        is_active=course.is_active,
        created_at=course.created_at
    )

@router.get("/", response_model=List[CourseResponse])
async def get_courses(current_user: User = Depends(get_current_user)):
    courses = await Course.find_all().to_list()
    return [
        CourseResponse(
            id=str(course.id),
            name=course.name,
            description=course.description,
            duration_months=course.duration_months,
            fee=course.fee,
            coaching_center_id=course.coaching_center_id,
            is_active=course.is_active,
            created_at=course.created_at
        )
        for course in courses
    ]

@router.post("/batches", response_model=BatchResponse)
async def create_batch(
    batch_data: BatchCreate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role not in ["admin", "teacher"]:
        raise HTTPException(status_code=403, detail="Insufficient permissions")
    
    batch = Batch(**batch_data.dict())
    await batch.insert()
    
    return BatchResponse(
        id=str(batch.id),
        **batch_data.dict(),
        current_students=batch.current_students,
        is_active=batch.is_active,
        created_at=batch.created_at
    )

@router.get("/batches", response_model=List[BatchResponse])
async def get_batches(current_user: User = Depends(get_current_user)):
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
