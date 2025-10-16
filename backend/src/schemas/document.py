from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class DocumentBase(BaseModel):
    filename: str
    file_path: str
    file_size: int
    mime_type: str
    pages_count: int
    knowledge_base_id: str

class DocumentCreate(DocumentBase):
    pass

class DocumentUpdate(BaseModel):
    status: Optional[str] = None

class DocumentResponse(DocumentBase):
    id: str
    created_at: datetime
    updated_at: Optional[datetime]
    status: str

    class Config:
        from_attributes = True
