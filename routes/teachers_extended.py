from fastapi import APIRouter, Depends, HTTPException, Query
from typing import List, Optional
from models.teacher_extended import Teacher, TeacherCreate, TeacherUpdate, TeacherResponse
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
        rating=teacher.rating,
        student_count=teacher.student_count,
        is_active=teacher.is_active,
        created_at=teacher.created_at
    )

@router.get("/", response_model=List[TeacherResponse])
async def get_teachers(
    status: Optional[str] = Query(None),
    subject: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    current_user: User = Depends(get_current_user)
):
    query = {}
    
    if status and status != "all":
        if status == "active":
            query["is_active"] = True
        elif status == "inactive":
            query["is_active"] = False
    
    teachers = await Teacher.find(query).to_list()
    
    # Filter by subject and search
    if subject and subject != "all":
        teachers = [t for t in teachers if subject in t.specialization]
    
    if search:
        teachers = [t for t in teachers if search.lower() in t.employee_id.lower()]
    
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
            qualification=teacher.qualification,
            bio=teacher.bio,
            rating=teacher.rating,
            student_count=teacher.student_count,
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
        qualification=teacher.qualification,
        bio=teacher.bio,
        rating=teacher.rating,
        student_count=teacher.student_count,
        is_active=teacher.is_active,
        created_at=teacher.created_at
    )

@router.put("/{teacher_id}", response_model=TeacherResponse)
async def update_teacher(
    teacher_id: str,
    teacher_data: TeacherUpdate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can update teachers")
    
    teacher = await Teacher.get(teacher_id)
    if not teacher:
        raise HTTPException(status_code=404, detail="Teacher not found")
    
    update_data = teacher_data.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(teacher, field, value)
    
    await teacher.save()
    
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
        qualification=teacher.qualification,
        bio=teacher.bio,
        rating=teacher.rating,
        student_count=teacher.student_count,
        is_active=teacher.is_active,
        created_at=teacher.created_at
    )

@router.delete("/{teacher_id}")
async def delete_teacher(
    teacher_id: str,
    current_user: User = Depends(get_current_user)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can delete teachers")
    
    teacher = await Teacher.get(teacher_id)
    if not teacher:
        raise HTTPException(status_code=404, detail="Teacher not found")
    
    await teacher.delete()
    return {"message": "Teacher deleted successfully"}

@router.get("/stats/overview")
async def get_teacher_stats(current_user: User = Depends(get_current_user)):
    teachers = await Teacher.find_all().to_list()
    
    total = len(teachers)
    active = len([t for t in teachers if t.is_active])
    inactive = total - active
    total_students = sum(t.student_count for t in teachers)
    avg_rating = sum(t.rating for t in teachers) / total if total > 0 else 0
    total_salary = sum(t.salary for t in teachers)
    
    return {
        "total": total,
        "active": active,
        "inactive": inactive,
        "total_students": total_students,
        "average_rating": round(avg_rating, 1),
        "total_salary": total_salary
    }