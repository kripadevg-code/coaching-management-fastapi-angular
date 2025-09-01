
from fastapi import APIRouter, HTTPException, status, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from models.user import User, UserCreate, UserResponse, UserRole
from auth.jwt_handler import create_access_token, verify_password, get_password_hash, verify_token
from pydantic import BaseModel
from datetime import timedelta
from typing import List

router = APIRouter()
security = HTTPBearer()

class LoginRequest(BaseModel):
    email: str
    password: str

class LoginResponse(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

class SuperAdminLoginRequest(BaseModel):
    username: str
    password: str

class CreateAdminRequest(BaseModel):
    email: str
    password: str
    first_name: str
    last_name: str

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    user_id = verify_token(credentials.credentials)
    user = await User.get(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

async def get_current_admin(current_user: User = Depends(get_current_user)):
    if current_user.role not in [UserRole.ADMIN, UserRole.SUPER_ADMIN]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required"
        )
    return current_user

async def get_current_super_admin(current_user: User = Depends(get_current_user)):
    if current_user.role != UserRole.SUPER_ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Super admin access required"
        )
    return current_user

@router.post("/register", response_model=UserResponse)
async def register(user_data: UserCreate):
    # Check if user already exists
    existing_user = await User.find_one(User.email == user_data.email)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Hash password and create user
    hashed_password = get_password_hash(user_data.password)
    user = User(
        email=user_data.email,
        password=hashed_password,
        first_name=user_data.first_name,
        last_name=user_data.last_name,
        role=user_data.role
    )
    await user.insert()
    
    return UserResponse(
        id=str(user.id),
        email=user.email,
        first_name=user.first_name,
        last_name=user.last_name,
        role=user.role,
        is_active=user.is_active,
        created_at=user.created_at
    )

@router.post("/login", response_model=LoginResponse)
async def login(login_data: LoginRequest):
    user = await User.find_one(User.email == login_data.email)
    if not user or not verify_password(login_data.password, user.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Inactive user"
        )
    
    access_token_expires = timedelta(minutes=30)
    access_token = create_access_token(
        data={"sub": str(user.id)}, expires_delta=access_token_expires
    )
    
    return LoginResponse(
        access_token=access_token,
        token_type="bearer",
        user=UserResponse(
            id=str(user.id),
            email=user.email,
            first_name=user.first_name,
            last_name=user.last_name,
            role=user.role,
            is_active=user.is_active,
            created_at=user.created_at
        )
    )

@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: User = Depends(get_current_user)):
    return UserResponse(
        id=str(current_user.id),
        email=current_user.email,
        first_name=current_user.first_name,
        last_name=current_user.last_name,
        role=current_user.role,
        is_active=current_user.is_active,
        created_at=current_user.created_at
    )

@router.post("/super-admin/login", response_model=LoginResponse)
async def super_admin_login(login_data: SuperAdminLoginRequest):
    """Super admin login with hardcoded credentials"""
    # Hardcoded super admin credentials
    SUPER_ADMIN_USERNAME = "superadmin"
    SUPER_ADMIN_PASSWORD = "superadmin123"
    
    if login_data.username != SUPER_ADMIN_USERNAME or login_data.password != SUPER_ADMIN_PASSWORD:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid super admin credentials"
        )
    
    # Check if super admin user exists in database, if not create one
    super_admin = await User.find_one(User.role == UserRole.SUPER_ADMIN)
    if not super_admin:
        hashed_password = get_password_hash(SUPER_ADMIN_PASSWORD)
        super_admin = User(
            email="superadmin@system.com",
            password=hashed_password,
            first_name="Super",
            last_name="Admin",
            role=UserRole.SUPER_ADMIN
        )
        await super_admin.insert()
    
    access_token_expires = timedelta(minutes=60)  # Longer session for super admin
    access_token = create_access_token(
        data={"sub": str(super_admin.id)}, expires_delta=access_token_expires
    )
    
    return LoginResponse(
        access_token=access_token,
        token_type="bearer",
        user=UserResponse(
            id=str(super_admin.id),
            email=super_admin.email,
            first_name=super_admin.first_name,
            last_name=super_admin.last_name,
            role=super_admin.role,
            is_active=super_admin.is_active,
            created_at=super_admin.created_at
        )
    )

@router.post("/admin/create", response_model=UserResponse)
async def create_admin(admin_data: CreateAdminRequest, current_user: User = Depends(get_current_super_admin)):
    """Create a new admin user (only super admin can do this)"""
    # Check if admin already exists
    existing_admin = await User.find_one(User.email == admin_data.email)
    if existing_admin:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Hash password and create admin
    hashed_password = get_password_hash(admin_data.password)
    admin = User(
        email=admin_data.email,
        password=hashed_password,
        first_name=admin_data.first_name,
        last_name=admin_data.last_name,
        role=UserRole.ADMIN
    )
    await admin.insert()
    
    return UserResponse(
        id=str(admin.id),
        email=admin.email,
        first_name=admin.first_name,
        last_name=admin.last_name,
        role=admin.role,
        is_active=admin.is_active,
        created_at=admin.created_at
    )

@router.get("/admin/list", response_model=List[UserResponse])
async def list_admins(current_user: User = Depends(get_current_super_admin)):
    """List all admin users (only super admin can do this)"""
    admins = await User.find(User.role == UserRole.ADMIN).to_list()
    return [
        UserResponse(
            id=str(admin.id),
            email=admin.email,
            first_name=admin.first_name,
            last_name=admin.last_name,
            role=admin.role,
            is_active=admin.is_active,
            created_at=admin.created_at
        )
        for admin in admins
    ]

@router.delete("/admin/{admin_id}")
async def delete_admin(admin_id: str, current_user: User = Depends(get_current_super_admin)):
    """Delete an admin user (only super admin can do this)"""
    admin = await User.get(admin_id)
    if not admin:
        raise HTTPException(status_code=404, detail="Admin not found")
    
    if admin.role != UserRole.ADMIN:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Can only delete admin users"
        )
    
    await admin.delete()
    return {"message": "Admin deleted successfully"}
