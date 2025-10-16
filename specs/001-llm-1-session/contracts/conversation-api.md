# API Contract: Conversation Management

## Endpoint: `/api/conversations/`

### GET /api/conversations/
**Purpose:** Retrieve all conversation sessions for the authenticated user
**Method:** GET
**Auth Required:** Yes (Bearer token)

**Request:**
```
Headers:
  Authorization: Bearer {jwt_token}
```

**Response (200 OK):**
```
{
  "conversations": [
    {
      "id": "uuid-string",
      "title": "string",
      "created_at": "2023-10-15T10:30:00Z",
      "updated_at": "2023-10-15T10:30:00Z",
      "llm_config_id": "uuid-string",
      "knowledge_base_id": "uuid-string | null"
    }
  ]
}
```

### POST /api/conversations/
**Purpose:** Create a new conversation session
**Method:** POST
**Auth Required:** Yes (Bearer token)

**Request:**
```
Headers:
  Authorization: Bearer {jwt_token}
  Content-Type: application/json

Body:
{
  "title": "string (optional)",
  "llm_config_id": "uuid-string",
  "knowledge_base_id": "uuid-string (optional)"
}
```

**Response (201 Created):**
```
{
  "id": "uuid-string",
  "title": "string",
  "created_at": "2023-10-15T10:30:00Z",
  "updated_at": "2023-10-15T10:30:00Z",
  "llm_config_id": "uuid-string",
  "knowledge_base_id": "uuid-string | null"
}
```

### DELETE /api/conversations/{conversation_id}
**Purpose:** Delete a conversation session
**Method:** DELETE
**Auth Required:** Yes (Bearer token)

**Request:**
```
Headers:
  Authorization: Bearer {jwt_token}

Path Params:
  conversation_id: uuid-string
```

**Response (204 No Content):**

## Endpoint: `/api/conversations/{conversation_id}/messages`

### GET /api/conversations/{conversation_id}/messages
**Purpose:** Retrieve all messages in a conversation
**Method:** GET
**Auth Required:** Yes (Bearer token)

**Request:**
```
Headers:
  Authorization: Bearer {jwt_token}

Path Params:
  conversation_id: uuid-string
```

**Response (200 OK):**
```
{
  "messages": [
    {
      "id": "uuid-string",
      "content": "string",
      "role": "user | assistant",
      "timestamp": "2023-10-15T10:30:00Z",
      "sequence_number": 1
    }
  ]
}
```

### POST /api/conversations/{conversation_id}/messages
**Purpose:** Add a new message to conversation and get LLM response
**Method:** POST
**Auth Required:** Yes (Bearer token)

**Request:**
```
Headers:
  Authorization: Bearer {jwt_token}
  Content-Type: application/json

Path Params:
  conversation_id: uuid-string

Body:
{
  "content": "string"
}
```

**Response (201 Created):**
```
{
  "user_message": {
    "id": "uuid-string",
    "content": "string",
    "role": "user",
    "timestamp": "2023-10-15T10:30:00Z",
    "sequence_number": 1
  },
  "assistant_response": {
    "id": "uuid-string",
    "content": "string",
    "role": "assistant",
    "timestamp": "2023-10-15T10:30:00Z",
    "sequence_number": 2
  }
}
```