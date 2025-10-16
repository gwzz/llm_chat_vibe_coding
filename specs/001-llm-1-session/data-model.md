# Data Model: LLM Chat System

## Entity: ConversationSession

**Description:** Represents a unique chat session with its own history of messages between user and LLM

**Fields:**
- `id` (UUID): Unique identifier for the session
- `title` (String): Title of the conversation (auto-generated if not provided)
- `created_at` (DateTime): Timestamp when session was created
- `updated_at` (DateTime): Timestamp when session was last updated
- `user_id` (UUID): Reference to the user who owns the session
- `llm_config_id` (UUID): Reference to the LLM configuration used in this session
- `knowledge_base_id` (UUID, optional): Reference to the knowledge base used in this session

**Validation rules:**
- Title must be 1-100 characters
- Created and updated timestamps are automatically managed
- User_id must reference an existing user
- llm_config_id must reference an existing, valid LLM configuration

**State transitions:**
- Active (default): Session is available for new messages
- Archived: Session is read-only, no new messages allowed
- Deleted: Session is marked for deletion (soft delete)

## Entity: LLMConfiguration

**Description:** Contains the connection details for an LLM including model name, API endpoint, and authentication key

**Fields:**
- `id` (UUID): Unique identifier for the configuration
- `name` (String): User-friendly name for this LLM configuration
- `model_name` (String): Name of the LLM model (e.g., "gpt-4", "claude-3-sonnet")
- `api_endpoint` (String): URL of the LLM API
- `api_key_encrypted` (String): Encrypted API key for authentication
- `created_at` (DateTime): Timestamp when configuration was created
- `updated_at` (DateTime): Timestamp when configuration was last updated
- `user_id` (UUID): Reference to the user who owns this configuration
- `is_default` (Boolean): Whether this is the default configuration for the user

**Validation rules:**
- Name must be 1-100 characters
- Model name must be 1-100 characters
- API endpoint must be a valid URL
- API key must be properly encrypted before storage
- Only one configuration can be default per user

**State transitions:**
- Active (default): Configuration is available for use
- Inactive: Configuration is temporarily disabled
- Deleted: Configuration is marked for deletion (soft delete)

## Entity: KnowledgeBase

**Description:** Represents a collection of processed documents that can be used as context for LLM conversations

**Fields:**
- `id` (UUID): Unique identifier for the knowledge base
- `name` (String): User-friendly name for this knowledge base
- `description` (String, optional): Description of the knowledge base contents
- `created_at` (DateTime): Timestamp when knowledge base was created
- `updated_at` (DateTime): Timestamp when knowledge base was last updated
- `user_id` (UUID): Reference to the user who owns this knowledge base
- `status` (String): Current processing status (e.g., 'processing', 'ready', 'failed')

**Validation rules:**
- Name must be 1-100 characters
- Description must be 0-1000 characters if provided
- Status must be one of the allowed values: 'processing', 'ready', 'failed'

**State transitions:**
- Processing: Knowledge base is being created from uploaded documents
- Ready: Knowledge base is available for use in conversations
- Failed: Processing failed, needs review
- Deleted: Knowledge base is marked for deletion (soft delete)

## Entity: Document

**Description:** Represents an uploaded file (PDF) that has been processed and indexed for knowledge base use

**Fields:**
- `id` (UUID): Unique identifier for the document
- `filename` (String): Original name of the uploaded file
- `file_path` (String): Relative path to the stored file
- `file_size` (Integer): Size of the file in bytes
- `mime_type` (String): MIME type of the file
- `pages_count` (Integer): Number of pages in the document
- `created_at` (DateTime): Timestamp when document was uploaded
- `updated_at` (DateTime): Timestamp when document was last updated
- `knowledge_base_id` (UUID): Reference to the knowledge base this document belongs to
- `status` (String): Processing status (e.g., 'uploaded', 'processing', 'indexed', 'failed')

**Validation rules:**
- Filename must be 1-255 characters
- File size must be within the system limit (10MB)
- MIME type must be supported (application/pdf)
- Pages count must be a positive integer
- Knowledge base ID must reference an existing knowledge base

**State transitions:**
- Uploaded: File has been received but not yet processed
- Processing: File is being parsed and indexed
- Indexed: File content has been processed and indexed
- Failed: Processing failed

## Entity: Message

**Description:** Represents a single unit of conversation, either from the user or the LLM

**Fields:**
- `id` (UUID): Unique identifier for the message
- `content` (Text): The actual message content
- `role` (String): The role of the sender ('user' or 'assistant')
- `timestamp` (DateTime): When the message was sent/received
- `conversation_session_id` (UUID): Reference to the conversation session this message belongs to
- `sequence_number` (Integer): The order of the message in the conversation

**Validation rules:**
- Content must be 1-50,000 characters
- Role must be either 'user' or 'assistant'
- Sequence number must be unique within the conversation session
- Conversation session ID must reference an existing session

**State transitions:**
- Active (default): Message is part of an active conversation
- Deleted: Message is marked for deletion (soft delete) as part of conversation deletion

## Entity Relationships

**ConversationSession** 1 ←→ * **Message**: A conversation session contains many messages
**User** 1 ←→ * **ConversationSession**: A user has many conversation sessions
**User** 1 ←→ * **LLMConfiguration**: A user has many LLM configurations
**User** 1 ←→ * **KnowledgeBase**: A user has many knowledge bases
**KnowledgeBase** 1 ←→ * **Document**: A knowledge base contains many documents
**ConversationSession** → **LLMConfiguration**: A conversation uses one LLM configuration
**ConversationSession** → **KnowledgeBase** (optional): A conversation optionally uses one knowledge base