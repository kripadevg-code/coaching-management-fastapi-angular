
from beanie import Document
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class CoachingCenter(Document):
    name: str
    description: Optional[str] = None
    address: str
    phone: str
    email: str
    owner_id: str
    is_active: bool = True
    created_at: datetime = datetime.utcnow()
    
    class Settings:
        name = "coaching_centers"

class CoachingCenterCreate(BaseModel):
    name: str
    description: Optional[str] = None
    address: str
    phone: str
    email: str

class CoachingCenterResponse(BaseModel):
    id: str
    name: str
    description: Optional[str]
    address: str
    phone: str
    email: str
    is_active: bool
    created_at: datetime
