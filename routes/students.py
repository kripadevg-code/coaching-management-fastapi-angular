from fastapi import APIRouter, Depends, HTTPException
from typing import List
from models.student import Student, StudentEnrollment, StudentCreate, StudentEnrollmentCreate, StudentResponse
from models.user import User
from routes.auth import get_current_user
import re

router = APIRouter()

@router.post("/", response_model=StudentResponse)
async def create_student(
    student_data: StudentCreate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role not in ["admin"]:
        raise HTTPException(status_code=403, detail="Only admins can create students")
    
    # Auto-generate student_id if not provided
    if not student_data.student_id:
        # Find the highest existing student_id in the format STU-0001
        students = await Student.find_all().to_list()
        max_num = 0
        for s in students:
            if s.student_id:
                match = re.match(r"STU-(\d+)", s.student_id)
                if match:
                    num = int(match.group(1))
                    if num > max_num:
                        max_num = num
        new_id = f"STU-{max_num+1:04d}"
        student_data.student_id = new_id
    
    # Ensure student_id is always a string
    student_dict = student_data.dict()
    if not student_dict.get('student_id'):
        student_dict['student_id'] = ''
    student = Student(**student_dict)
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

@router.get("/{student_id}", response_model=StudentResponse)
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

@router.put("/{student_id}", response_model=StudentResponse)
async def update_student(
    student_id: str,
    student_data: StudentCreate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role not in ["admin"]:
        raise HTTPException(status_code=403, detail="Only admins can update students")
    
    student = await Student.get(student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Update student fields
    for field, value in student_data.dict().items():
        setattr(student, field, value)
    
    await student.save()
    
    return StudentResponse(
        id=str(student.id),
        **student_data.dict(),
        created_at=student.created_at
    )

@router.delete("/{student_id}")
async def delete_student(
    student_id: str,
    current_user: User = Depends(get_current_user)
):
    if current_user.role not in ["admin"]:
        raise HTTPException(status_code=403, detail="Only admins can delete students")
    
    student = await Student.get(student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    await student.delete()
    
    return {"message": "Student deleted successfully"}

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
