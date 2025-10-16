from sqlalchemy import Column, String, DateTime, ForeignKey, Boolean
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from uuid import uuid4
from ..core.database import Base


class ConversationSession(Base):
    __tablename__ = "conversation_sessions"

    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    title = Column(String(100), nullable=False)  # 1-100 characters as per requirements
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())
    is_active = Column(Boolean, default=True)
    
    # Foreign keys
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    llm_config_id = Column(String, ForeignKey("llm_configurations.id"))  # Optional
    knowledge_base_id = Column(String, ForeignKey("knowledge_bases.id"))  # Optional

    # Relationships
    user = relationship("User", back_populates="conversation_sessions")
    llm_configuration = relationship("LLMConfiguration")
    knowledge_base = relationship("KnowledgeBase")
    messages = relationship("Message", back_populates="conversation_session", order_by="Message.sequence_number")

    def __repr__(self):
        return f"<ConversationSession(id={self.id}, title={self.title})>"