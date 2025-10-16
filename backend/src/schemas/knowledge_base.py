from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class KnowledgeBaseBase(BaseModel):
    name: str
    description: Optional[str] = None

class KnowledgeBaseCreate(KnowledgeBaseBase):
    pass

class KnowledgeBaseUpdate(KnowledgeBaseBase):
    pass

class KnowledgeBaseResponse(KnowledgeBaseBase):
    id: str
    created_at: datetime
    updated_at: Optional[datetime]
    status: str
    documents_count: int

    class Config:
        from_attributes = True
