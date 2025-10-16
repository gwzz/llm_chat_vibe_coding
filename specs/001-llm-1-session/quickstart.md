# Quickstart Guide: LLM Chat System

## Prerequisites

- Node.js 18+ and npm/yarn
- Python 3.11+
- MySQL 8.0+
- Redis 7.0+
- Docker (for Qdrant vector database)

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd llm-chat-system
```

### 2. Set up backend
```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file in the backend directory:
```env
DATABASE_URL=mysql://username:password@localhost:3306/llmchat
REDIS_URL=redis://localhost:6379
QDRANT_URL=http://localhost:6333
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 3. Set up frontend
```bash
cd frontend
npm install
```

Create a `.env.local` file in the frontend directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_WS_URL=ws://localhost:8000
```

### 4. Start services
```bash
# Terminal 1: Start Qdrant
docker run -d --name qdrant-container -p 6333:6333 -v $(pwd)/qdrant_storage:/qdrant/storage qdrant/qdrant

# Terminal 2: Start backend
cd backend
python -m src.main

# Terminal 3: Start frontend
cd frontend
npm run dev
```

## Running the Application

### Backend (FastAPI)
```bash
cd backend
uvicorn src.main:app --reload --port 8000
```

### Frontend (Next.js)
```bash
cd frontend
npm run dev
```

Visit `http://localhost:3000` to access the application.

## Key Features Setup

### 1. User Registration & Authentication
- New users can register via the frontend
- JWT tokens are used for authentication
- All API requests require Authorization header with Bearer token

### 2. LLM Configuration
- Navigate to "LLM Management" in the frontend
- Add your LLM provider details (model name, API endpoint, API key)
- Test the configuration before saving

### 3. Knowledge Base Creation
- Navigate to "Knowledge Base" in the frontend
- Create a new knowledge base by providing a name
- Upload PDF documents to the knowledge base
- Wait for processing to complete before using in conversations

### 4. Conversation Management
- Start new conversations from the main chat interface
- Switch between existing conversations using the sidebar
- Select an LLM configuration and knowledge base for each conversation
- All messages are saved automatically

## API Documentation
- Backend API documentation: `http://localhost:8000/docs` (Swagger UI)
- Backend API Redoc: `http://localhost:8000/redoc`

## Development

### Backend Development
- All API endpoints follow REST principles
- Use FastAPI's automatic validation and type hints
- Services are organized in the `services` directory
- Models follow Pydantic validation patterns

### Frontend Development
- Next.js App Router is used for routing
- Components are built using shadcn/ui
- API calls are handled through the `services` directory
- State management uses React hooks and context as needed

### Testing
#### Backend:
```bash
cd backend
pytest
```

#### Frontend:
```bash
cd frontend
npm test
# or for E2E tests
npx playwright test
```

## Environment Configuration

### Backend Environment Variables
- `DATABASE_URL`: MySQL connection string
- `REDIS_URL`: Redis connection string
- `QDRANT_URL`: Qdrant vector database URL
- `SECRET_KEY`: JWT secret key
- `ALGORITHM`: JWT algorithm (default: HS256)
- `ACCESS_TOKEN_EXPIRE_MINUTES`: Token expiry time

### Frontend Environment Variables
- `NEXT_PUBLIC_API_URL`: Backend API URL
- `NEXT_PUBLIC_WS_URL`: WebSocket URL for real-time chat