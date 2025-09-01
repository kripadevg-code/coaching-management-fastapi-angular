import os
from pydantic import BaseSettings

class Settings(BaseSettings):
    mongodb_url: str = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
    secret_key: str = os.getenv("SECRET_KEY", "your-secret-key-change-in-production")
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    cors_origins: list = ["http://localhost:4200", "http://0.0.0.0:4200"]
    
    class Config:
        env_file = ".env"

settings = Settings()