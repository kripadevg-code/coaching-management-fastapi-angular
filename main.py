from fastapi import FastAPI, HTTPException, Depends, WebSocket, WebSocketDisconnect
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
import asyncio
from datetime import datetime, timedelta
from typing import Optional, List
import json

# Import all models and routes
from models.user import User, UserRole
from models.coaching_center import CoachingCenter
from models.course import Course, Batch
from models.student import Student, StudentEnrollment
from models.teacher import Teacher
from models.attendance import Attendance
from models.exam import Exam, ExamResult
from models.fee import FeeStructure, Invoice, Payment
from auth.jwt_handler import create_access_token, verify_token
from routes import auth, coaching_centers, courses, students, teachers, attendance, exams, fees
from websocket_manager import WebSocketManager

# WebSocket manager instance
websocket_manager = WebSocketManager()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize MongoDB
    import os
    mongodb_url = os.getenv(
        "MONGODB_URL",
        "mongodb+srv://kripadevg:hanTZ123@coaching.5ueiamh.mongodb.net/coaching_db?retryWrites=true&w=majority&ssl=true&tlsAllowInvalidCertificates=true&authSource=admin"
    )
    if not mongodb_url:
        raise ValueError("MONGODB_URL environment variable is required")
    
    # Add SSL settings for Replit environment
    client = AsyncIOMotorClient(
        mongodb_url,
        serverSelectionTimeoutMS=30000,
        connectTimeoutMS=30000,
        socketTimeoutMS=30000,
        maxPoolSize=10,
        ssl=True,
        ssl_cert_reqs=None,
        tlsAllowInvalidCertificates=True,
        tlsInsecure=True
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
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200", "http://0.0.0.0:4200"],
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
