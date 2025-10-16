from sqlalchemy import Column, String, DateTime, Text, Boolean, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from uuid import uuid4
from ..core.database import Base


class LLMConfiguration(Base):
    __tablename__ = "llm_configurations"

    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    name = Column(String(100), nullable=False)  # 1-100 characters as per requirements
    model_name = Column(String(100), nullable=False)  # 1-100 characters as per requirements
    api_endpoint = Column(String(500), nullable=False)  # URL field
    api_key_encrypted = Column(Text, nullable=False)  # Encrypted API key
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())
    is_default = Column(Boolean, default=False)
    
    # Foreign key to user who owns this configuration
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    
    # Relationship
    user = relationship("User", back_populates="llm_configurations")

    def __repr__(self):
        return f"<LLMConfiguration(id={self.id}, name={self.name}, model={self.model_name})>"