from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Boolean
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from uuid import uuid4
from ..core.database import Base


class Message(Base):
    __tablename__ = "messages"

    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    content = Column(Text, nullable=False)  # Up to 50,000 characters as per requirements
    role = Column(String(20), nullable=False)  # 'user' or 'assistant'
    timestamp = Column(DateTime, server_default=func.now())
    sequence_number = Column(Integer, nullable=False)
    
    # Foreign key to conversation session
    conversation_session_id = Column(String, ForeignKey("conversation_sessions.id"), nullable=False)
    
    # Relationship
    conversation_session = relationship("ConversationSession", back_populates="messages")

    def __repr__(self):
        return f"<Message(id={self.id}, role={self.role}, content='{self.content[:50]}...')>"