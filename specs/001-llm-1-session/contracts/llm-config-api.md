# API Contract: LLM Configuration Management

## Endpoint: `/api/llm-configurations/`

### GET /api/llm-configurations/
**Purpose:** Retrieve all LLM configurations for the authenticated user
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
  "llm_configurations": [
    {
      "id": "uuid-string",
      "name": "string",
      "model_name": "string",
      "api_endpoint": "string (URL)",
      "created_at": "2023-10-15T10:30:00Z",
      "updated_at": "2023-10-15T10:30:00Z",
      "is_default": boolean
    }
  ]
}
```

### POST /api/llm-configurations/
**Purpose:** Create a new LLM configuration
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
  "model_name": "string",
  "api_endpoint": "string (URL)",
  "api_key": "string"
}
```

**Response (201 Created):**
```
{
  "id": "uuid-string",
  "name": "string",
  "model_name": "string",
  "api_endpoint": "string (URL)",
  "created_at": "2023-10-15T10:30:00Z",
  "updated_at": "2023-10-15T10:30:00Z",
  "is_default": false
}
```

### PUT /api/llm-configurations/{config_id}
**Purpose:** Update an existing LLM configuration
**Method:** PUT
**Auth Required:** Yes (Bearer token)

**Request:**
```
Headers:
  Authorization: Bearer {jwt_token}
  Content-Type: application/json

Path Params:
  config_id: uuid-string

Body:
{
  "name": "string",
  "model_name": "string",
  "api_endpoint": "string (URL)",
  "api_key": "string (optional - only if updating)"
}
```

**Response (200 OK):**
```
{
  "id": "uuid-string",
  "name": "string",
  "model_name": "string",
  "api_endpoint": "string (URL)",
  "created_at": "2023-10-15T10:30:00Z",
  "updated_at": "2023-10-15T10:30:00Z",
  "is_default": boolean
}
```

### DELETE /api/llm-configurations/{config_id}
**Purpose:** Delete an LLM configuration
**Method:** DELETE
**Auth Required:** Yes (Bearer token)

**Request:**
```
Headers:
  Authorization: Bearer {jwt_token}

Path Params:
  config_id: uuid-string
```

**Response (204 No Content):**

## Endpoint: `/api/llm-configurations/{config_id}/validate`

### POST /api/llm-configurations/{config_id}/validate
**Purpose:** Validate an LLM configuration by testing connectivity
**Method:** POST
**Auth Required:** Yes (Bearer token)

**Request:**
```
Headers:
  Authorization: Bearer {jwt_token}

Path Params:
  config_id: uuid-string
```

**Response (200 OK):**
```
{
  "valid": boolean,
  "message": "string"
}
```

## Endpoint: `/api/llm-configurations/{config_id}/set-default`

### POST /api/llm-configurations/{config_id}/set-default
**Purpose:** Set an LLM configuration as the default
**Method:** POST
**Auth Required:** Yes (Bearer token)

**Request:**
```
Headers:
  Authorization: Bearer {jwt_token}

Path Params:
  config_id: uuid-string
```

**Response (200 OK):**
```
{
  "message": "Default configuration updated successfully"
}
```