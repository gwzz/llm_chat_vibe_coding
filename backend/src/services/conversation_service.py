from typing import List, Optional
from uuid import UUID
from sqlalchemy.orm import Session
from fastapi import Depends
from ..models.conversation_session import ConversationSession
from ..models.message import Message
from ..models.user import User
from ..utils.logger import (
    log_conversation_created, 
    log_message_added, 
    log_conversation_accessed, 
    log_conversation_deleted,
    log_error_processing_message
)
from pydantic import BaseModel


class MessageCreate(BaseModel):
    content: str
    role: str
    sequence_number: int


class ConversationSessionCreate(BaseModel):
    title: str
    llm_config_id: Optional[str] = None
    knowledge_base_id: Optional[str] = None


class ConversationService:
    def __init__(self, db: Session = None):
        self.db = db

    async def create_conversation_session(
        self, 
        user_id: UUID, 
        session_data: ConversationSessionCreate
    ) -> ConversationSession:
        try:
            db_session = ConversationSession(
                title=session_data.title,
                user_id=user_id,
                llm_config_id=session_data.llm_config_id,
                knowledge_base_id=session_data.knowledge_base_id
            )
            self.db.add(db_session)
            self.db.commit()
            self.db.refresh(db_session)
            
            # Log the conversation creation
            log_conversation_created(str(db_session.id), str(user_id))
            
            return db_session
        except Exception as e:
            log_error_processing_message("unknown", str(e))
            raise e

    async def get_conversation_session(
        self, 
        session_id: UUID, 
        user_id: UUID
    ) -> Optional[ConversationSession]:
        try:
            # Log the access attempt
            log_conversation_accessed(str(session_id), str(user_id))
            
            return self.db.query(ConversationSession).filter(
                ConversationSession.id == session_id,
                ConversationSession.user_id == user_id
            ).first()
        except Exception as e:
            log_error_processing_message(str(session_id), str(e))
            raise e

    async def get_user_conversations(
        self, 
        user_id: UUID
    ) -> List[ConversationSession]:
        try:
            conversations = self.db.query(ConversationSession).filter(
                ConversationSession.user_id == user_id
            ).order_by(ConversationSession.updated_at.desc()).all()
            
            return conversations
        except Exception as e:
            log_error_processing_message("all_user_conversations", str(e))
            raise e

    async def add_message_to_conversation(
        self, 
        session_id: UUID, 
        message_data: MessageCreate
    ) -> Message:
        try:
            db_message = Message(
                content=message_data.content,
                role=message_data.role,
                sequence_number=message_data.sequence_number,
                conversation_session_id=session_id
            )
            self.db.add(db_message)
            self.db.commit()
            self.db.refresh(db_message)
            
            # Log the message addition
            log_message_added(str(session_id), str(db_message.id), message_data.role)
            
            return db_message
        except Exception as e:
            log_error_processing_message(str(session_id), str(e))
            raise e

    async def get_conversation_messages(
        self, 
        session_id: UUID
    ) -> List[Message]:
        try:
            messages = self.db.query(Message).filter(
                Message.conversation_session_id == session_id
            ).order_by(Message.sequence_number).all()
            
            return messages
        except Exception as e:
            log_error_processing_message(str(session_id), str(e))
            raise e

    async def delete_conversation_session(
        self, 
        session_id: UUID, 
        user_id: UUID
    ) -> bool:
        try:
            session = self.db.query(ConversationSession).filter(
                ConversationSession.id == session_id,
                ConversationSession.user_id == user_id
            ).first()
            
            if session:
                self.db.delete(session)
                self.db.commit()
                
                # Log the deletion
                log_conversation_deleted(str(session_id), str(user_id))
                
                return True
            return False
        except Exception as e:
            log_error_processing_message(str(session_id), str(e))
            raise e