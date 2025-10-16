from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from ..models.knowledge_base import KnowledgeBase
from ..models.document import Document
from ..schemas.knowledge_base import KnowledgeBaseCreate, KnowledgeBaseUpdate
from ..schemas.document import DocumentCreate, DocumentUpdate
import uuid

class KnowledgeBaseService:
    def __init__(self, db: Session):
        self.db = db

    def get_user_knowledge_bases(self, user_id: str) -> List[KnowledgeBase]:
        """获取用户的所有知识库"""
        return self.db.query(KnowledgeBase).filter(KnowledgeBase.user_id == user_id).all()

    def get_knowledge_base_by_id(self, kb_id: str) -> Optional[KnowledgeBase]:
        """根据ID获取知识库"""
        return self.db.query(KnowledgeBase).filter(KnowledgeBase.id == kb_id).first()

    def get_knowledge_base_by_id_and_user(self, kb_id: str, user_id: str) -> Optional[KnowledgeBase]:
        """根据ID和用户ID获取知识库"""
        return self.db.query(KnowledgeBase).filter(
            KnowledgeBase.id == kb_id,
            KnowledgeBase.user_id == user_id
        ).first()

    def create_knowledge_base(self, kb_data: KnowledgeBaseCreate, user_id: str) -> KnowledgeBase:
        """创建新的知识库"""
        db_kb = KnowledgeBase(
            id=str(uuid.uuid4()),
            name=kb_data.name,
            description=kb_data.description,
            user_id=user_id,
            status="processing"
        )
        self.db.add(db_kb)
        self.db.commit()
        self.db.refresh(db_kb)
        return db_kb

    def update_knowledge_base(self, kb_id: str, kb_data: KnowledgeBaseUpdate) -> Optional[KnowledgeBase]:
        """更新知识库"""
        db_kb = self.get_knowledge_base_by_id(kb_id)
        if db_kb:
            if kb_data.name is not None:
                db_kb.name = kb_data.name
            if kb_data.description is not None:
                db_kb.description = kb_data.description
            self.db.commit()
            self.db.refresh(db_kb)
        return db_kb

    def delete_knowledge_base(self, kb_id: str) -> bool:
        """删除知识库及其所有文档"""
        db_kb = self.get_knowledge_base_by_id(kb_id)
        if db_kb:
            # 先删除所有相关文档
            self.db.query(Document).filter(Document.knowledge_base_id == kb_id).delete()
            # 再删除知识库
            self.db.delete(db_kb)
            self.db.commit()
            return True
        return False

    def get_documents_in_knowledge_base(self, kb_id: str) -> List[Document]:
        """获取知识库中的所有文档"""
        return self.db.query(Document).filter(Document.knowledge_base_id == kb_id).all()

    def create_document(self, doc_data: DocumentCreate) -> Document:
        """创建新的文档记录"""
        db_doc = Document(
            id=str(uuid.uuid4()),
            filename=doc_data.filename,
            file_path=doc_data.file_path,
            file_size=doc_data.file_size,
            mime_type=doc_data.mime_type,
            pages_count=doc_data.pages_count,
            knowledge_base_id=doc_data.knowledge_base_id,
            status="processing"
        )
        self.db.add(db_doc)
        self.db.commit()
        self.db.refresh(db_doc)
        return db_doc

    def update_document_status(self, doc_id: str, status: str) -> Optional[Document]:
        """更新文档状态"""
        db_doc = self.db.query(Document).filter(Document.id == doc_id).first()
        if db_doc:
            db_doc.status = status
            self.db.commit()
            self.db.refresh(db_doc)
        return db_doc

    def get_document_count_in_knowledge_base(self, kb_id: str) -> int:
        """获取知识库中的文档数量"""
        kb = self.get_knowledge_base_by_id(kb_id)
        return len(kb.documents) if kb else 0
