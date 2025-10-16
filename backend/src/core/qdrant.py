from qdrant_client import QdrantClient
from ..core.config import settings


class QdrantConnection:
    def __init__(self):
        self.client = QdrantClient(
            url=settings.QDRANT_URL,
            # If using Qdrant Cloud, you might need an API key:
            # api_key="your-api-key"
        )
    
    def get_client(self):
        return self.client


# Global qdrant connection instance
qdrant_connection = QdrantConnection()


def get_qdrant():
    return qdrant_connection.get_client()