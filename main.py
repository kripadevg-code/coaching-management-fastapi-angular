from fastapi import FastAPI,  WebSocket, WebSocketDisconnect, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
from datetime import datetime, timedelta
import json
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel
from typing import Optional, List
from jose import JWTError, jwt
from passlib.context import CryptContext
from bson import ObjectId
import os
from dotenv import load_dotenv

# Import all models and routes
from models.user import User
from models.coaching_center import CoachingCenter
from models.course import Course, Batch
from models.student import Student, StudentEnrollment
from models.teacher import Teacher
from models.attendance import Attendance
from models.exam import Exam, ExamResult
from models.fee import FeeStructure, Invoice, Payment
from routes import auth, coaching_centers, courses, students, teachers, attendance, exams, fees
from websocket_manager import WebSocketManager

# WebSocket manager instance
websocket_manager = WebSocketManager()

load_dotenv()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize MongoDB
    mongodb_url = os.getenv( "MONGODB_URL")
    if not mongodb_url:
        raise ValueError("MONGODB_URL environment variable is required")
    client = AsyncIOMotorClient(
        mongodb_url,
        serverSelectionTimeoutMS=30000,
        connectTimeoutMS=30000,
        socketTimeoutMS=30000,
        maxPoolSize=10
    )
    
    await init_beanie(database=client.coaching_db,
                      document_models=[
                          User, CoachingCenter, Course, Batch, Student,
                          StudentEnrollment, Teacher, Attendance, Exam,
                          ExamResult, FeeStructure, Invoice, Payment
                      ])
    yield
    # Cleanup
    client.close()

app = FastAPI(title="Coaching Management System",
              description="A comprehensive SaaS platform for coaching centers",
              version="1.0.0",
              lifespan=lifespan)

# CORS middleware
origins = [
    "http://localhost:4200",
    "http://0.0.0.0:4200",
    "http://localhost",
    "http://localhost:80"
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(coaching_centers.router,
                   prefix="/api/coaching-centers",
                   tags=["Coaching Centers"])
app.include_router(courses.router, prefix="/api/courses", tags=["Courses"])
app.include_router(students.router, prefix="/api/students", tags=["Students"])
app.include_router(teachers.router, prefix="/api/teachers", tags=["Teachers"])
app.include_router(attendance.router,
                   prefix="/api/attendance",
                   tags=["Attendance"])
app.include_router(exams.router, prefix="/api/exams", tags=["Exams"])
app.include_router(fees.router, prefix="/api/fees", tags=["Fees"])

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
            "coaching_centers": "/api/coaching-centers",
            "attendance": "/api/attendance",
            "exams": "/api/exams",
            "fees": "/api/fees",
            "health": "/api/health"
        },
        "docs": "/docs"
    }
