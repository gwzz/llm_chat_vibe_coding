import redis.asyncio as redis
from ..core.config import settings


class RedisConnection:
    def __init__(self):
        self.redis = None
    
    async def connect(self):
        self.redis = await redis.from_url(
            settings.REDIS_URL,
            encoding="utf-8",
            decode_responses=True
        )
    
    async def close(self):
        if self.redis:
            await self.redis.close()
    
    def get_client(self):
        return self.redis


# Global redis connection instance
redis_connection = RedisConnection()


async def get_redis():
    return redis_connection.get_client()


# Helper functions for common operations
async def set_value(key: str, value: str, expire: int = 3600):
    redis_client = await get_redis()
    return await redis_client.set(key, value, ex=expire)


async def get_value(key: str):
    redis_client = await get_redis()
    return await redis_client.get(key)


async def delete_key(key: str):
    redis_client = await get_redis()
    return await redis_client.delete(key)