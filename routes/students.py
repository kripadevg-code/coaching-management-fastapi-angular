
from fastapi import APIRouter, Depends, HTTPException
from typing import List
from models.student import Student, StudentEnrollment, StudentCreate, StudentEnrollmentCreate, StudentResponse
from models.user import User
from routes.auth import get_current_user

router = APIRouter()

@router.post("/", response_model=StudentResponse)
async def create_student(
    student_data: StudentCreate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role not in ["admin"]:
        raise HTTPException(status_code=403, detail="Only admins can create students")
    
    student = Student(**student_data.dict())
    await student.insert()
    
    return StudentResponse(
        id=str(student.id),
        **student_data.dict(),
        created_at=student.created_at
    )

@router.get("/", response_model=List[StudentResponse])
async def get_students(current_user: User = Depends(get_current_user)):
    students = await Student.find_all().to_list()
    return [
        StudentResponse(
            id=str(student.id),
            user_id=student.user_id,
            student_id=student.student_id,
            date_of_birth=student.date_of_birth,
            phone=student.phone,
            address=student.address,
            guardian_name=student.guardian_name,
            guardian_phone=student.guardian_phone,
            coaching_center_id=student.coaching_center_id,
            created_at=student.created_at
        )
        for student in students
    ]

@router.post("/enroll")
async def enroll_student(
    enrollment_data: StudentEnrollmentCreate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role not in ["admin", "teacher"]:
        raise HTTPException(status_code=403, detail="Insufficient permissions")
    
    enrollment = StudentEnrollment(**enrollment_data.dict())
    await enrollment.insert()
    
    return {"message": "Student enrolled successfully"}

@router.get("/{student_id}")
async def get_student(
    student_id: str,
    current_user: User = Depends(get_current_user)
):
    student = await Student.get(student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    return StudentResponse(
        id=str(student.id),
        user_id=student.user_id,
        student_id=student.student_id,
        date_of_birth=student.date_of_birth,
        phone=student.phone,
        address=student.address,
        guardian_name=student.guardian_name,
        guardian_phone=student.guardian_phone,
        coaching_center_id=student.coaching_center_id,
        created_at=student.created_at
    )
