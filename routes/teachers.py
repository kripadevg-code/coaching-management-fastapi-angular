
from fastapi import APIRouter, Depends, HTTPException
from typing import List
from models.teacher import Teacher, TeacherCreate, TeacherResponse
from models.user import User
from routes.auth import get_current_user

router = APIRouter()

@router.post("/", response_model=TeacherResponse)
async def create_teacher(
    teacher_data: TeacherCreate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can create teachers")
    
    teacher = Teacher(**teacher_data.dict())
    await teacher.insert()
    
    return TeacherResponse(
        id=str(teacher.id),
        **teacher_data.dict(),
        is_active=teacher.is_active,
        created_at=teacher.created_at
    )

@router.get("/", response_model=List[TeacherResponse])
async def get_teachers(current_user: User = Depends(get_current_user)):
    teachers = await Teacher.find_all().to_list()
    return [
        TeacherResponse(
            id=str(teacher.id),
            user_id=teacher.user_id,
            employee_id=teacher.employee_id,
            specialization=teacher.specialization,
            experience_years=teacher.experience_years,
            phone=teacher.phone,
            address=teacher.address,
            salary=teacher.salary,
            coaching_center_id=teacher.coaching_center_id,
            is_active=teacher.is_active,
            created_at=teacher.created_at
        )
        for teacher in teachers
    ]

@router.get("/{teacher_id}", response_model=TeacherResponse)
async def get_teacher(
    teacher_id: str,
    current_user: User = Depends(get_current_user)
):
    teacher = await Teacher.get(teacher_id)
    if not teacher:
        raise HTTPException(status_code=404, detail="Teacher not found")
    
    return TeacherResponse(
        id=str(teacher.id),
        user_id=teacher.user_id,
        employee_id=teacher.employee_id,
        specialization=teacher.specialization,
        experience_years=teacher.experience_years,
        phone=teacher.phone,
        address=teacher.address,
        salary=teacher.salary,
        coaching_center_id=teacher.coaching_center_id,
        is_active=teacher.is_active,
        created_at=teacher.created_at
    )
