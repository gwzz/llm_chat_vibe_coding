# API Contract: Knowledge Base Management

## Endpoint: `/api/knowledge-bases/`

### GET /api/knowledge-bases/
**Purpose:** Retrieve all knowledge bases for the authenticated user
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
  "knowledge_bases": [
    {
      "id": "uuid-string",
      "name": "string",
      "description": "string | null",
      "created_at": "2023-10-15T10:30:00Z",
      "updated_at": "2023-10-15T10:30:00Z",
      "status": "processing | ready | failed",
      "documents_count": 0
    }
  ]
}
```

### POST /api/knowledge-bases/
**Purpose:** Create a new knowledge base
**Method:** POST
**Auth Required:** Yes (Bearer token)

**Request:**
```
Headers:
  Authorization: Bearer {jwt_token}
  Content-Type: application/json

Body:
{
  "name": "string",
  "description": "string (optional)"
}
```

**Response (201 Created):**
```
{
  "id": "uuid-string",
  "name": "string",
  "description": "string | null",
  "created_at": "2023-10-15T10:30:00Z",
  "updated_at": "2023-10-15T10:30:00Z",
  "status": "processing",
  "documents_count": 0
}
```

### DELETE /api/knowledge-bases/{kb_id}
**Purpose:** Delete a knowledge base and all its documents
**Method:** DELETE
**Auth Required:** Yes (Bearer token)

**Request:**
```
Headers:
  Authorization: Bearer {jwt_token}

Path Params:
  kb_id: uuid-string
```

**Response (204 No Content):**

## Endpoint: `/api/knowledge-bases/{kb_id}/documents`

### GET /api/knowledge-bases/{kb_id}/documents
**Purpose:** Retrieve all documents in a knowledge base
**Method:** GET
**Auth Required:** Yes (Bearer token)

**Request:**
```
Headers:
  Authorization: Bearer {jwt_token}

Path Params:
  kb_id: uuid-string
```

**Response (200 OK):**
```
{
  "documents": [
    {
      "id": "uuid-string",
      "filename": "string",
      "file_size": integer,
      "mime_type": "string",
      "pages_count": integer,
      "created_at": "2023-10-15T10:30:00Z",
      "status": "uploaded | processing | indexed | failed"
    }
  ]
}
```

### POST /api/knowledge-bases/{kb_id}/documents
**Purpose:** Upload a document to a knowledge base
**Method:** POST
**Auth Required:** Yes (Bearer token)

**Request:**
```
Headers:
  Authorization: Bearer {jwt_token}
  Content-Type: multipart/form-data

Path Params:
  kb_id: uuid-string

FormData:
  file: PDF file (max 10MB)
```

**Response (201 Created):**
```
{
  "id": "uuid-string",
  "filename": "string",
  "file_size": integer,
  "mime_type": "application/pdf",
  "pages_count": integer,
  "created_at": "2023-10-15T10:30:00Z",
  "status": "processing"
}
```

## Endpoint: `/api/knowledge-bases/{kb_id}/search`

### POST /api/knowledge-bases/{kb_id}/search
**Purpose:** Search within a knowledge base (advanced search functionality)
**Method:** POST
**Auth Required:** Yes (Bearer token)

**Request:**
```
Headers:
  Authorization: Bearer {jwt_token}
  Content-Type: application/json

Path Params:
  kb_id: uuid-string

Body:
{
  "query": "string",
  "filters": {
    "document_ids": ["uuid-string"],
    "date_range": {
      "start": "2023-01-01",
      "end": "2023-12-31"
    }
  },
  "limit": 10,
  "offset": 0
}
```

**Response (200 OK):**
```
{
  "results": [
    {
      "id": "uuid-string",
      "content": "string",
      "document_id": "uuid-string",
      "document_name": "string",
      "score": 0.95,
      "metadata": {}
    }
  ],
  "total_count": integer
}
```