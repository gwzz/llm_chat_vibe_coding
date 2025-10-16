import asyncio
from typing import List, Optional
from llama_index.core import VectorStoreIndex, SimpleDirectoryReader, ServiceContext
from llama_index.llms.openai import OpenAI
from llama_index.core.llms import ChatMessage
from pydantic import BaseModel
from ..models.llm_configuration import LLMConfiguration
from ..core.config import settings
from sqlalchemy.orm import Session
from fastapi import Depends
import httpx
import json
from cryptography.fernet import Fernet
import os


def get_db():
    # Import here to avoid circular import
    from ..core.database import SessionLocal
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


class LLMService:
    def __init__(self, db: Session = None):
        self.db = db
        # In a real implementation, you'd have a proper encryption key management
        # For now, using a fixed key for demo purposes (not secure for production)
        self.cipher_suite = Fernet(os.getenv("ENCRYPTION_KEY", Fernet.generate_key()))

    def encrypt_api_key(self, api_key: str) -> str:
        """Encrypt the API key before storing"""
        return self.cipher_suite.encrypt(api_key.encode()).decode()

    def decrypt_api_key(self, encrypted_api_key: str) -> str:
        """Decrypt the API key for use"""
        return self.cipher_suite.decrypt(encrypted_api_key.encode()).decode()

    async def get_llm_response(
        self, 
        user_message: str, 
        llm_config_id: str, 
        knowledge_base_id: Optional[str] = None
    ) -> str:
        """
        Get response from LLM based on user message and configuration
        """
        # Get the LLM configuration from database
        llm_config = self.db.query(LLMConfiguration).filter(
            LLMConfiguration.id == llm_config_id
        ).first()
        
        if not llm_config:
            raise ValueError(f"LLM configuration {llm_config_id} not found")
        
        # Decrypt the API key
        decrypted_api_key = self.decrypt_api_key(llm_config.api_key_encrypted)
        
        # In a real implementation, we would use the specific LLM provider
        # For now, we'll simulate the API call with httpx
        async with httpx.AsyncClient() as client:
            # This is a simplified example - in reality, you'd need to handle
            # different API formats for different LLM providers
            headers = {
                "Authorization": f"Bearer {decrypted_api_key}",
                "Content-Type": "application/json"
            }
            
            # Prepare the request payload for the LLM API
            payload = {
                "model": llm_config.model_name,
                "messages": [
                    {"role": "user", "content": user_message}
                ],
                "max_tokens": 1000,
                "temperature": 0.7
            }
            
            try:
                response = await client.post(
                    llm_config.api_endpoint,
                    json=payload,
                    headers=headers,
                    timeout=30.0  # 30 second timeout
                )
                
                if response.status_code == 200:
                    result = response.json()
                    # Extract the response content (format depends on the LLM provider)
                    # This is generic - different providers have different response structures
                    choices = result.get("choices", [])
                    if choices:
                        return choices[0].get("message", {}).get("content", "No response generated")
                    else:
                        return "No response generated"
                else:
                    return f"Error from LLM API: {response.status_code} - {response.text}"
                    
            except Exception as e:
                return f"Error communicating with LLM: {str(e)}"

    async def validate_llm_config(self, llm_config_id: str) -> bool:
        """
        Validate that the LLM configuration can connect and respond
        """
        try:
            test_response = await self.get_llm_response(
                "Hello, this is a test message to validate the API configuration.",
                llm_config_id
            )
            
            # Check if we got a valid response
            if test_response and not test_response.startswith("Error"):
                return True
            return False
        except Exception:
            return False

    async def create_llm_configuration(
        self,
        user_id: str,
        name: str,
        model_name: str,
        api_endpoint: str,
        api_key: str
    ) -> LLMConfiguration:
        """Create a new LLM configuration with encrypted API key"""
        encrypted_api_key = self.encrypt_api_key(api_key)
        
        new_config = LLMConfiguration(
            name=name,
            model_name=model_name,
            api_endpoint=api_endpoint,
            api_key_encrypted=encrypted_api_key,
            user_id=user_id
        )
        
        self.db.add(new_config)
        self.db.commit()
        self.db.refresh(new_config)
        
        return new_config

    async def update_llm_configuration(
        self,
        config_id: str,
        user_id: str,
        **updates
    ) -> Optional[LLMConfiguration]:
        """Update an existing LLM configuration"""
        config = self.db.query(LLMConfiguration).filter(
            LLMConfiguration.id == config_id,
            LLMConfiguration.user_id == user_id
        ).first()
        
        if not config:
            return None
            
        # Handle API key encryption if it's being updated
        if 'api_key' in updates:
            updates['api_key_encrypted'] = self.encrypt_api_key(updates.pop('api_key'))
            
        for field, value in updates.items():
            setattr(config, field, value)
            
        self.db.commit()
        self.db.refresh(config)
        
        return config

    async def set_default_configuration(
        self,
        config_id: str,
        user_id: str
    ) -> bool:
        """Set a configuration as the default for a user"""
        # First, unset the current default (if any)
        current_default = self.db.query(LLMConfiguration).filter(
            LLMConfiguration.user_id == user_id,
            LLMConfiguration.is_default == True
        ).first()
        
        if current_default:
            current_default.is_default = False
            self.db.commit()
        
        # Set the new default
        config = self.db.query(LLMConfiguration).filter(
            LLMConfiguration.id == config_id,
            LLMConfiguration.user_id == user_id
        ).first()
        
        if config:
            config.is_default = True
            self.db.commit()
            return True
            
        return False


# Example of how to use LlamaIndex for RAG (retrieval augmented generation)
# This would be used when knowledge_base_id is provided
async def process_with_knowledge_base(
    user_message: str,
    knowledge_base_id: str
) -> str:
    """
    Process user message with knowledge base context using LlamaIndex
    """
    # In a real implementation, this would:
    # 1. Fetch the knowledge base from storage
    # 2. Create a VectorStoreIndex from the knowledge base documents
    # 3. Query the index with the user message
    # 4. Generate a response based on the retrieved context
    
    # For now, return a placeholder message
    return f"Processed with knowledge base {knowledge_base_id}: {user_message}"