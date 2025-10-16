from sqlalchemy import Column, String, DateTime, Integer, Text, Boolean, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from uuid import uuid4
from ..core.database import Base


class Document(Base):
    __tablename__ = "documents"

    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    filename = Column(String(255), nullable=False)  # 1-255 characters
    file_path = Column(String(500), nullable=False)  # Relative path to stored file
    file_size = Column(Integer, nullable=False)  # Size in bytes
    mime_type = Column(String(100), nullable=False)  # MIME type (e.g., application/pdf)
    pages_count = Column(Integer, nullable=False)  # Number of pages in document
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())
    status = Column(String(20), nullable=False, default="uploaded")  # uploaded, processing, indexed, failed
    
    # Foreign key to knowledge base this document belongs to
    knowledge_base_id = Column(String, ForeignKey("knowledge_bases.id"), nullable=False)
    
    # Relationships
    knowledge_base = relationship("KnowledgeBase", back_populates="documents")

    def __repr__(self):
        return f"<Document(id={self.id}, filename={self.filename}, status={self.status})>"