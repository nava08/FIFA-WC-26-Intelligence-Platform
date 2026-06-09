import os
from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List

class Settings(BaseSettings):
    PROJECT_NAME: str = "FIFA World Cup 2026 Engine"
    API_V1_STR: str = "/api"
    DATABASE_URL: str
    REDIS_URL: str
    CORS_ORIGINS: List[str] = ["http://localhost:5173", "http://localhost:3000"]

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

settings = Settings(
    DATABASE_URL=os.getenv("DATABASE_URL", "postgresql+asyncpg://postgres:postgres@localhost:5432/wc26"),
    REDIS_URL=os.getenv("REDIS_URL", "redis://localhost:6379/0")
)