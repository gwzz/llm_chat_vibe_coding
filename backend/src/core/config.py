from pydantic_settings import BaseSettings
import os
from pydantic import Field


class Settings(BaseSettings):
    SECRET_KEY: str = Field(default="your-secret-key-change-in-production", env="SECRET_KEY")
    ALGORITHM: str = Field(default="HS256", env="ALGORITHM")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = Field(default=30, env="ACCESS_TOKEN_EXPIRE_MINUTES")
    DATABASE_URL: str = Field(default="sqlite:///./llm_chat.db", env="DATABASE_URL")
    REDIS_URL: str = Field(default="redis://localhost:6379", env="REDIS_URL")
    QDRANT_URL: str = Field(default="http://localhost:6333", env="QDRANT_URL")

    class Config:
        env_file = ".env"


settings = Settings()