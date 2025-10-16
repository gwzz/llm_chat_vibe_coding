from fastapi import WebSocket, WebSocketDisconnect
from typing import List
import json


class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def send_personal_message(self, message: str, websocket: WebSocket):
        await websocket.send_text(message)

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            await connection.send_text(message)


manager = ConnectionManager()


# This would be integrated into the main FastAPI app
# For now, this is a standalone WebSocket handler
async def websocket_endpoint(websocket: WebSocket, conversation_id: str):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            # Process the message data
            message_data = json.loads(data)
            
            # In a real implementation, you would:
            # 1. Validate the user has access to this conversation
            # 2. Add the message to the conversation
            # 3. Get a response from the LLM
            # 4. Send both the user message and LLM response back
            
            # For now, we'll just echo back a simulated response
            response_data = {
                "conversation_id": conversation_id,
                "user_message": message_data,
                "llm_response": f"Simulated response to: {message_data.get('content', '')}",
                "timestamp": "2023-10-15T10:30:00Z"
            }
            
            await manager.send_personal_message(json.dumps(response_data), websocket)
    except WebSocketDisconnect:
        manager.disconnect(websocket)
        # Optionally notify other clients that this client disconnected