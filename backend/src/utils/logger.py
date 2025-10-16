import logging
from ..core.error_handler import log_info, log_error, log_warning


def log_conversation_created(conversation_id: str, user_id: str):
    """Log when a conversation is created"""
    log_info(f"Conversation {conversation_id} created for user {user_id}")


def log_message_added(conversation_id: str, message_id: str, role: str):
    """Log when a message is added to a conversation"""
    log_info(f"Message {message_id} (role: {role}) added to conversation {conversation_id}")


def log_llm_request(conversation_id: str, llm_config_id: str):
    """Log when an LLM request is made"""
    log_info(f"LLM request made for conversation {conversation_id} using config {llm_config_id}")


def log_llm_response(conversation_id: str, response_length: int):
    """Log when an LLM response is received"""
    log_info(f"LLM response received for conversation {conversation_id}, length: {response_length}")


def log_conversation_accessed(conversation_id: str, user_id: str):
    """Log when a conversation is accessed"""
    log_info(f"Conversation {conversation_id} accessed by user {user_id}")


def log_conversation_deleted(conversation_id: str, user_id: str):
    """Log when a conversation is deleted"""
    log_info(f"Conversation {conversation_id} deleted by user {user_id}")


def log_error_processing_message(conversation_id: str, error: str):
    """Log when there's an error processing a message"""
    log_error(f"Error processing message in conversation {conversation_id}: {error}")