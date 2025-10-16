from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from uuid import UUID
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..core.security import get_current_user
from ..services.llm_service import LLMService
from ..models.llm_configuration import LLMConfiguration


router = APIRouter(prefix="/llm-configurations", tags=["llm-configurations"])


@router.get("/", response_model=List[dict])
async def get_llm_configurations(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Retrieve all LLM configurations for the authenticated user"""
    llm_service = LLMService(db)
    
    # In a real implementation, we would query from the database
    # For now, we'll return a placeholder response
    configs = db.query(LLMConfiguration).filter(
        LLMConfiguration.user_id == current_user.id
    ).all()
    
    return [{
        "id": str(config.id),
        "name": config.name,
        "model_name": config.model_name,
        "api_endpoint": config.api_endpoint,
        "created_at": config.created_at,
        "updated_at": config.updated_at,
        "is_default": config.is_default
    } for config in configs]


@router.post("/", response_model=dict)
async def create_llm_configuration(
    config_data: dict,  # Using dict for simplicity, would be a Pydantic model in real implementation
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new LLM configuration"""
    llm_service = LLMService(db)
    
    new_config = await llm_service.create_llm_configuration(
        user_id=current_user.id,
        name=config_data.get('name'),
        model_name=config_data.get('model_name'),
        api_endpoint=config_data.get('api_endpoint'),
        api_key=config_data.get('api_key')
    )
    
    return {
        "id": str(new_config.id),
        "name": new_config.name,
        "model_name": new_config.model_name,
        "api_endpoint": new_config.api_endpoint,
        "created_at": new_config.created_at,
        "updated_at": new_config.updated_at,
        "is_default": new_config.is_default
    }


@router.put("/{config_id}", response_model=dict)
async def update_llm_configuration(
    config_id: UUID,
    config_data: dict,  # Using dict for simplicity, would be a Pydantic model in real implementation
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update an existing LLM configuration"""
    llm_service = LLMService(db)
    
    updated_config = await llm_service.update_llm_configuration(
        config_id=str(config_id),
        user_id=current_user.id,
        **config_data
    )
    
    if not updated_config:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="LLM configuration not found or you don't have permission to update it"
        )
    
    return {
        "id": str(updated_config.id),
        "name": updated_config.name,
        "model_name": updated_config.model_name,
        "api_endpoint": updated_config.api_endpoint,
        "created_at": updated_config.created_at,
        "updated_at": updated_config.updated_at,
        "is_default": updated_config.is_default
    }


@router.delete("/{config_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_llm_configuration(
    config_id: UUID,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete an LLM configuration"""
    config = db.query(LLMConfiguration).filter(
        LLMConfiguration.id == config_id,
        LLMConfiguration.user_id == current_user.id
    ).first()
    
    if not config:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="LLM configuration not found or you don't have permission to delete it"
        )
    
    db.delete(config)
    db.commit()


@router.post("/{config_id}/validate", response_model=dict)
async def validate_llm_configuration(
    config_id: UUID,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Validate an LLM configuration by testing connectivity"""
    # Verify the user has access to this configuration
    config = db.query(LLMConfiguration).filter(
        LLMConfiguration.id == config_id,
        LLMConfiguration.user_id == current_user.id
    ).first()
    
    if not config:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="LLM configuration not found or you don't have permission to validate it"
        )
    
    llm_service = LLMService(db)
    is_valid = await llm_service.validate_llm_config(str(config_id))
    
    return {
        "valid": is_valid,
        "message": "Configuration is valid" if is_valid else "Configuration validation failed"
    }


@router.post("/{config_id}/set-default", response_model=dict)
async def set_default_llm_configuration(
    config_id: UUID,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Set an LLM configuration as the default"""
    llm_service = LLMService(db)
    success = await llm_service.set_default_configuration(
        config_id=str(config_id),
        user_id=current_user.id
    )
    
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="LLM configuration not found or you don't have permission to set it as default"
        )
    
    return {
        "message": "Default configuration updated successfully"
    }