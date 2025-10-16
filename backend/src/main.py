from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from src.api.conversation_router import router as conversation_router
from src.api.llm_config_router import router as llm_config_router
from src.api.auth_router import router as auth_router
from src.api.knowledge_base_router import router as knowledge_base_router
from src.api.websocket_router import websocket_endpoint
from src.core.database import engine, Base
from src.core.config import settings
import uvicorn
from fastapi.routing import APIRoute
from contextlib import asynccontextmanager


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create database tables
    Base.metadata.create_all(bind=engine)
    yield
    # Any cleanup code can go here


app = FastAPI(
    title="LLM Chat System API",
    description="API for the LLM Chat System with conversation management, LLM configuration, and knowledge base functionality",
    version="0.1.0",
    lifespan=lifespan
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, change this to specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(conversation_router, prefix="/api")
app.include_router(llm_config_router, prefix="/api")
app.include_router(auth_router)
app.include_router(knowledge_base_router)

# Add websocket endpoint
@app.websocket("/ws/{conversation_id}")
async def websocket_route(websocket, conversation_id: str):
    await websocket_endpoint(websocket, conversation_id)

# Health check endpoint
@app.get("/health")
async def health_check():
    return {"status": "healthy"}

# Root endpoint
@app.get("/")
async def root():
    return {"message": "Welcome to the LLM Chat System API"}


if __name__ == "__main__":
    uvicorn.run("src.main:app", host="0.0.0.0", port=8000, reload=True)
