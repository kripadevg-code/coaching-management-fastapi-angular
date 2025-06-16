
from fastapi import APIRouter, Depends, HTTPException
from typing import List
from models.coaching_center import CoachingCenter, CoachingCenterCreate, CoachingCenterResponse
from models.user import User
from routes.auth import get_current_user

router = APIRouter()

@router.post("/", response_model=CoachingCenterResponse)
async def create_coaching_center(
    center_data: CoachingCenterCreate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can create coaching centers")
    
    center = CoachingCenter(
        **center_data.dict(),
        owner_id=str(current_user.id)
    )
    await center.insert()
    
    return CoachingCenterResponse(
        id=str(center.id),
        **center_data.dict(),
        is_active=center.is_active,
        created_at=center.created_at
    )

@router.get("/", response_model=List[CoachingCenterResponse])
async def get_coaching_centers(current_user: User = Depends(get_current_user)):
    centers = await CoachingCenter.find_all().to_list()
    return [
        CoachingCenterResponse(
            id=str(center.id),
            name=center.name,
            description=center.description,
            address=center.address,
            phone=center.phone,
            email=center.email,
            is_active=center.is_active,
            created_at=center.created_at
        )
        for center in centers
    ]

@router.get("/{center_id}", response_model=CoachingCenterResponse)
async def get_coaching_center(
    center_id: str,
    current_user: User = Depends(get_current_user)
):
    center = await CoachingCenter.get(center_id)
    if not center:
        raise HTTPException(status_code=404, detail="Coaching center not found")
    
    return CoachingCenterResponse(
        id=str(center.id),
        name=center.name,
        description=center.description,
        address=center.address,
        phone=center.phone,
        email=center.email,
        is_active=center.is_active,
        created_at=center.created_at
    )
