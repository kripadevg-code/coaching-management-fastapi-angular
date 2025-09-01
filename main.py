from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
import json
from datetime import datetime
import logging
from config import settings
from middleware.error_handler import global_exception_handler, http_exception_handler
from utils.validators import validate_email, validate_phone

# Import all models and routes
from models.user import User
from models.course import Course, Batch
from models.student import Student, StudentEnrollment
from models.teacher import Teacher
from models.attendance import Attendance
from models.exam import Exam, ExamResult
from models.fee import FeeStructure, Invoice, Payment
from routes import auth, courses, students, teachers, attendance, exams, fees, batches, enrollments, dashboard
from websocket_manager import WebSocketManager

# WebSocket manager instance
websocket_manager = WebSocketManager()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize MongoDB
    logger.info("Starting application...")
    client = AsyncIOMotorClient(
        settings.mongodb_url,
        serverSelectionTimeoutMS=30000,
        connectTimeoutMS=30000,
        socketTimeoutMS=30000,
        maxPoolSize=10
    )
    
    await init_beanie(database=client.coaching_db,
                      document_models=[
                          User, Course, Batch, Student,
                          StudentEnrollment, Teacher, Attendance, Exam,
                          ExamResult, FeeStructure, Invoice, Payment
                      ])
    logger.info("Application started successfully")
    yield
    # Cleanup
    logger.info("Shutting down application...")
    client.close()

app = FastAPI(title="Coaching Management System",
              description="A comprehensive SaaS platform for coaching centers",
              version="1.0.0",
              lifespan=lifespan)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Error handlers
app.add_exception_handler(Exception, global_exception_handler)
app.add_exception_handler(HTTPException, http_exception_handler)

# Health check endpoint
@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow()}

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(courses.router, prefix="/api/courses", tags=["Courses"])
app.include_router(batches.router, prefix="/api/batches", tags=["Batches"])
app.include_router(students.router, prefix="/api/students", tags=["Students"])
app.include_router(enrollments.router, prefix="/api/enrollments", tags=["Enrollments"])
app.include_router(teachers.router, prefix="/api/teachers", tags=["Teachers"])
app.include_router(attendance.router,
                   prefix="/api/attendance",
                   tags=["Attendance"])
app.include_router(exams.router, prefix="/api/exams", tags=["Exams"])
app.include_router(fees.router, prefix="/api/fees", tags=["Fees"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["Dashboard"])

@app.get("/")
async def root():
    return {"message": "Coaching Management System API", "docs": "/docs"}

@app.websocket("/ws/{user_id}")
async def websocket_endpoint(websocket: WebSocket, user_id: str):
    await websocket_manager.connect(websocket, user_id)
    try:
        while True:
            data = await websocket.receive_text()
            # Handle incoming messages if needed
            await websocket_manager.send_personal_message(
                f"Echo: {data}", user_id)
    except WebSocketDisconnect:
        websocket_manager.disconnect(user_id)

# Notification endpoints
@app.post("/api/notifications/send")
async def send_notification(user_id: str,
                            message: str,
                            notification_type: str = "info"):
    """Send real-time notification to specific user"""
    notification = {
        "type": notification_type,
        "message": message,
        "timestamp": datetime.utcnow().isoformat()
    }
    await websocket_manager.send_personal_message(json.dumps(notification),
                                                  user_id)
    return {"status": "sent"}

@app.post("/api/notifications/broadcast")
async def broadcast_notification(message: str,
                                 notification_type: str = "info"):
    """Broadcast notification to all connected users"""
    notification = {
        "type": notification_type,
        "message": message,
        "timestamp": datetime.utcnow().isoformat()
    }
    await websocket_manager.broadcast(json.dumps(notification))
    return {"status": "broadcasted"}

# Health check endpoint
@app.get("/api/health")
async def health_check():
    return {"status": "healthy"}

# Root API endpoint
@app.get("/api")
async def api_root():
    return {
        "message": "Coaching Management System API",
        "version": "1.0.0",
        "endpoints": {
            "auth": "/api/auth",
            "students": "/api/students", 
            "teachers": "/api/teachers",
            "courses": "/api/courses",
            "attendance": "/api/attendance",
            "exams": "/api/exams",
            "fees": "/api/fees",
            "health": "/api/health"
        },
        "docs": "/docs"
    }
