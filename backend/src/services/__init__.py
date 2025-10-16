"""
Base service module containing common functionality for all services.
"""
from abc import ABC, abstractmethod
from typing import Any, Dict, List, Optional
from pydantic import BaseModel


class BaseService(ABC):
    """
    Abstract base class for all services providing common functionality.
    """
    
    @abstractmethod
    async def create(self, data: BaseModel) -> BaseModel:
        """Create a new entity"""
        pass

    @abstractmethod
    async def get_by_id(self, id: str) -> Optional[BaseModel]:
        """Get entity by ID"""
        pass

    @abstractmethod
    async def list(self, **kwargs) -> List[BaseModel]:
        """List entities with optional filters"""
        pass

    @abstractmethod
    async def update(self, id: str, data: BaseModel) -> Optional[BaseModel]:
        """Update an entity"""
        pass

    @abstractmethod
    async def delete(self, id: str) -> bool:
        """Delete an entity"""
        pass