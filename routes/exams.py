
from fastapi import APIRouter, Depends, HTTPException
from typing import List
from models.exam import Exam, ExamResult, ExamCreate, ExamResultCreate, ExamResponse, ExamResultResponse
from models.user import User
from routes.auth import get_current_user

router = APIRouter()

@router.post("/", response_model=ExamResponse)
async def create_exam(
    exam_data: ExamCreate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role not in ["admin", "teacher"]:
        raise HTTPException(status_code=403, detail="Only admins and teachers can create exams")
    
    exam = Exam(
        **exam_data.dict(),
        created_by=str(current_user.id)
    )
    await exam.insert()
    
    return ExamResponse(
        id=str(exam.id),
        **exam_data.dict(),
        created_by=str(current_user.id),
        created_at=exam.created_at
    )

@router.get("/", response_model=List[ExamResponse])
async def get_exams(current_user: User = Depends(get_current_user)):
    exams = await Exam.find_all().to_list()
    return [
        ExamResponse(
            id=str(exam.id),
            title=exam.title,
            description=exam.description,
            batch_id=exam.batch_id,
            exam_date=exam.exam_date,
            duration_minutes=exam.duration_minutes,
            total_marks=exam.total_marks,
            passing_marks=exam.passing_marks,
            created_by=exam.created_by,
            created_at=exam.created_at
        )
        for exam in exams
    ]

@router.post("/results", response_model=ExamResultResponse)
async def create_exam_result(
    result_data: ExamResultCreate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role not in ["admin", "teacher"]:
        raise HTTPException(status_code=403, detail="Only admins and teachers can add results")
    
    # Get exam details to calculate percentage and grade
    exam = await Exam.get(result_data.exam_id)
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found")
    
    percentage = (result_data.marks_obtained / exam.total_marks) * 100
    
    # Simple grading logic
    if percentage >= 90:
        grade = "A+"
    elif percentage >= 80:
        grade = "A"
    elif percentage >= 70:
        grade = "B"
    elif percentage >= 60:
        grade = "C"
    elif percentage >= exam.passing_marks:
        grade = "D"
    else:
        grade = "F"
    
    result = ExamResult(
        **result_data.dict(),
        percentage=percentage,
        grade=grade
    )
    await result.insert()
    
    return ExamResultResponse(
        id=str(result.id),
        **result_data.dict(),
        percentage=percentage,
        grade=grade,
        remarks=result.remarks,
        created_at=result.created_at
    )

@router.get("/results/student/{student_id}", response_model=List[ExamResultResponse])
async def get_student_results(
    student_id: str,
    current_user: User = Depends(get_current_user)
):
    results = await ExamResult.find(ExamResult.student_id == student_id).to_list()
    return [
        ExamResultResponse(
            id=str(result.id),
            exam_id=result.exam_id,
            student_id=result.student_id,
            marks_obtained=result.marks_obtained,
            percentage=result.percentage,
            grade=result.grade,
            remarks=result.remarks,
            created_at=result.created_at
        )
        for result in results
    ]
