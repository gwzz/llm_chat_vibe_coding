from pydantic import BaseModel, validator
from typing import Optional
import re


class UserCreate(BaseModel):
    username: str
    email: str
    password: str

    @validator("username")
    def validate_username(cls, v):
        if len(v) < 3 or len(v) > 50:
            raise ValueError("Username must be between 3 and 50 characters")
        if not re.match(r"^[a-zA-Z0-9_]+$", v):
            raise ValueError("Username can only contain letters, numbers, and underscores")
        return v

    @validator("email")
    def validate_email(cls, v):
        if not re.match(r"[^@]+@[^@]+\.[^@]+", v):
            raise ValueError("Invalid email format")
        return v

    @validator("password")
    def validate_password(cls, v):
        if len(v) < 8:
            raise ValueError("Password must be at least 8 characters")
        # Add more password requirements as needed
        return v


class UserLogin(BaseModel):
    username: str
    password: str


def validate_knowledge_base_name(name: str) -> None:
    """
    Validate knowledge base name.
    
    Args:
        name: The knowledge base name to validate
        
    Raises:
        ValueError: If the name is invalid
    """
    if not name or not name.strip():
        raise ValueError("Knowledge base name cannot be empty")
    
    if len(name) > 100:
        raise ValueError("Knowledge base name cannot exceed 100 characters")
    
    # Add more validation rules as needed
