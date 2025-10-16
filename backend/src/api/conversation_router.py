from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from uuid import UUID
import uuid
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..core.security import get_current_user
from ..services.conversation_service import ConversationService, ConversationSessionCreate
from ..models.conversation_session import ConversationSession
from ..models.message import Message


router = APIRouter(prefix="/conversations", tags=["conversations"])


@router.get("/", response_model=List[dict])
async def get_conversations(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Retrieve all conversation sessions for the authenticated user"""
    service = ConversationService(db)
    conversations = await service.get_user_conversations(current_user.id)
    
    return [{
        "id": str(conv.id),
        "title": conv.title,
        "created_at": conv.created_at,
        "updated_at": conv.updated_at,
        "llm_config_id": str(conv.llm_config_id) if conv.llm_config_id else None,
        "knowledge_base_id": str(conv.knowledge_base_id) if conv.knowledge_base_id else None
    } for conv in conversations]


@router.post("/", response_model=dict)
async def create_conversation(
    session_data: ConversationSessionCreate,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new conversation session"""
    service = ConversationService(db)
    
    # For now, we'll generate a default title if none is provided
    if not session_data.title:
        from datetime import datetime
        session_data.title = f"Conversation {datetime.now().strftime('%Y-%m-%d %H:%M')}"
    
    conversation = await service.create_conversation_session(
        user_id=current_user.id,
        session_data=session_data
    )
    
    return {
        "id": str(conversation.id),
        "title": conversation.title,
        "created_at": conversation.created_at,
        "updated_at": conversation.updated_at,
        "llm_config_id": str(conversation.llm_config_id) if conversation.llm_config_id else None,
        "knowledge_base_id": str(conversation.knowledge_base_id) if conversation.knowledge_base_id else None
    }


@router.delete("/{conversation_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_conversation(
    conversation_id: UUID,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a conversation session"""
    service = ConversationService(db)
    success = await service.delete_conversation_session(
        session_id=conversation_id,
        user_id=current_user.id
    )
    
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Conversation not found"
        )


@router.get("/{conversation_id}/messages", response_model=List[dict])
async def get_conversation_messages(
    conversation_id: UUID,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Retrieve all messages in a conversation"""
    service = ConversationService(db)
    conversation = await service.get_conversation_session(
        session_id=conversation_id,
        user_id=current_user.id
    )
    
    if not conversation:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Conversation not found"
        )
    
    messages = await service.get_conversation_messages(conversation_id)
    
    return [{
        "id": str(msg.id),
        "content": msg.content,
        "role": msg.role,
        "timestamp": msg.timestamp,
        "sequence_number": msg.sequence_number
    } for msg in messages]


@router.post("/{conversation_id}/messages", response_model=dict)
async def add_message_to_conversation(
    conversation_id: UUID,
    message_data: dict,  # Using dict for simplicity, would be a Pydantic model in real implementation
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Add a new message to conversation and get LLM response"""
    service = ConversationService(db)
    
    # Verify conversation exists and belongs to user
    conversation = await service.get_conversation_session(
        session_id=conversation_id,
        user_id=current_user.id
    )
    
    if not conversation:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Conversation not found"
        )
    
    # Find the next sequence number
    existing_messages = await service.get_conversation_messages(conversation_id)
    next_seq = len(existing_messages) + 1 if existing_messages else 1
    
    # Add user message
    user_message = await service.add_message_to_conversation(
        session_id=conversation_id,
        message_data=type('obj', (object,), {
            'content': message_data.get('content', ''),
            'role': 'user',
            'sequence_number': next_seq
        })()
    )
    
    # In a real implementation, we'd call the LLM service here to get a response
    # For now, we'll return a placeholder response
    from ..services.llm_service import LLMService
    llm_service = LLMService(db)
    
    llm_response = "This is a placeholder response. In a real implementation, this would come from the configured LLM."
    if conversation.llm_config_id:
        # llm_response = await llm_service.get_llm_response(
        #     user_message.content,
        #     str(conversation.llm_config_id),
        #     str(conversation.knowledge_base_id) if conversation.knowledge_base_id else None
        # )
        pass  # Placeholder for actual LLM call
    
    # Add LLM response as a message
    llm_message = await service.add_message_to_conversation(
        session_id=conversation_id,
        message_data=type('obj', (object,), {
            'content': llm_response,
            'role': 'assistant',
            'sequence_number': next_seq + 1
        })()
    )
    
    return {
        "user_message": {
            "id": str(user_message.id),
            "content": user_message.content,
            "role": user_message.role,
            "timestamp": user_message.timestamp,
            "sequence_number": user_message.sequence_number
        },
        "assistant_response": {
            "id": str(llm_message.id),
            "content": llm_message.content,
            "role": llm_message.role,
            "timestamp": llm_message.timestamp,
            "sequence_number": llm_message.sequence_number
        }
    }