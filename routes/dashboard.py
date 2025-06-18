from fastapi import APIRouter, Depends
from models.user import User
from models.student import Student
from models.teacher import Teacher
from models.course import Course, Batch
from models.attendance import Attendance
from models.fee import Invoice, Payment
from routes.auth import get_current_user
from datetime import datetime, timedelta

router = APIRouter()

@router.get("/stats")
async def get_dashboard_stats(current_user: User = Depends(get_current_user)):
    """Get dashboard statistics"""
    
    # Count totals
    total_students = await Student.find().count()
    total_teachers = await Teacher.find().count()
    total_courses = await Course.find().count()
    total_batches = await Batch.find().count()
    
    # Active counts
    active_students = await Student.find(Student.coaching_center_id == current_user.coaching_center_id).count()
    active_teachers = await Teacher.find(Teacher.coaching_center_id == current_user.coaching_center_id).count()
    active_courses = await Course.find(Course.is_active == True).count()
    active_batches = await Batch.find(Batch.is_active == True).count()
    
    # Recent activity (last 30 days)
    thirty_days_ago = datetime.utcnow() - timedelta(days=30)
    
    recent_students = await Student.find(Student.created_at >= thirty_days_ago).count()
    recent_teachers = await Teacher.find(Teacher.created_at >= thirty_days_ago).count()
    recent_batches = await Batch.find(Batch.created_at >= thirty_days_ago).count()
    
    # Attendance stats (last 7 days)
    seven_days_ago = datetime.utcnow() - timedelta(days=7)
    recent_attendance = await Attendance.find(Attendance.date >= seven_days_ago).count()
    present_attendance = await Attendance.find(
        (Attendance.date >= seven_days_ago) & (Attendance.is_present == True)
    ).count()
    
    attendance_rate = (present_attendance / recent_attendance * 100) if recent_attendance > 0 else 0
    
    # Fee stats
    total_invoices = await Invoice.find().count()
    paid_invoices = await Invoice.find(Invoice.status == "paid").count()
    pending_invoices = await Invoice.find(Invoice.status == "pending").count()
    
    # Revenue (last 30 days)
    recent_payments = await Payment.find(Payment.payment_date >= thirty_days_ago).to_list()
    recent_revenue = sum(payment.amount for payment in recent_payments)
    
    return {
        "totals": {
            "students": total_students,
            "teachers": total_teachers,
            "courses": total_courses,
            "batches": total_batches
        },
        "active": {
            "students": active_students,
            "teachers": active_teachers,
            "courses": active_courses,
            "batches": active_batches
        },
        "recent_activity": {
            "new_students": recent_students,
            "new_teachers": recent_teachers,
            "new_batches": recent_batches
        },
        "attendance": {
            "total_records": recent_attendance,
            "present_count": present_attendance,
            "attendance_rate": round(attendance_rate, 1)
        },
        "fees": {
            "total_invoices": total_invoices,
            "paid_invoices": paid_invoices,
            "pending_invoices": pending_invoices,
            "recent_revenue": recent_revenue
        }
    }

@router.get("/recent-enrollments")
async def get_recent_enrollments(current_user: User = Depends(get_current_user)):
    """Get recent student enrollments"""
    from models.student import StudentEnrollment
    
    # Get enrollments from last 7 days
    seven_days_ago = datetime.utcnow() - timedelta(days=7)
    recent_enrollments = await StudentEnrollment.find(
        StudentEnrollment.enrollment_date >= seven_days_ago
    ).to_list()
    
    # Get student and batch details for each enrollment
    enrollment_details = []
    for enrollment in recent_enrollments:
        student = await Student.get(enrollment.student_id)
        batch = await Batch.get(enrollment.batch_id)
        
        if student and batch:
            enrollment_details.append({
                "id": str(enrollment.id),
                "student_name": f"{student.user_id}",  # You might want to get actual name from User model
                "batch_name": batch.name,
                "enrollment_date": enrollment.enrollment_date,
                "status": enrollment.status
            })
    
    return enrollment_details

@router.get("/upcoming-batches")
async def get_upcoming_batches(current_user: User = Depends(get_current_user)):
    """Get upcoming batches starting in next 30 days"""
    thirty_days_from_now = datetime.utcnow() + timedelta(days=30)
    
    upcoming_batches = await Batch.find(
        (Batch.start_date >= datetime.utcnow()) & 
        (Batch.start_date <= thirty_days_from_now) &
        (Batch.is_active == True)
    ).to_list()
    
    batch_details = []
    for batch in upcoming_batches:
        course = await Course.get(batch.course_id)
        teacher = await Teacher.get(batch.teacher_id)
        
        batch_details.append({
            "id": str(batch.id),
            "name": batch.name,
            "course_name": course.name if course else "Unknown Course",
            "teacher_name": f"{teacher.user_id}" if teacher else "Unknown Teacher",
            "start_date": batch.start_date,
            "current_students": batch.current_students,
            "max_students": batch.max_students
        })
    
    return batch_details 