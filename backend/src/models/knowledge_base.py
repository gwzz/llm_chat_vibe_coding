from sqlalchemy import Column, String, DateTime, Text, Boolean, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from uuid import uuid4
from ..core.database import Base


class KnowledgeBase(Base):
    __tablename__ = "knowledge_bases"

    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    name = Column(String(100), nullable=False)  # 1-100 characters as per requirements
    description = Column(Text, nullable=True)  # 0-1000 characters if provided
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())
    status = Column(String(20), nullable=False, default="processing")  # processing, ready, failed
    is_active = Column(Boolean, default=True)
    
    # Foreign key to user who owns this knowledge base
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    
    # Relationships
    user = relationship("User", back_populates="knowledge_bases")
    documents = relationship("Document", back_populates="knowledge_base")
    conversation_sessions = relationship("ConversationSession", back_populates="knowledge_base")

    def __repr__(self):
        return f"<KnowledgeBase(id={self.id}, name={self.name}, status={self.status})>"