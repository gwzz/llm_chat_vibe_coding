import logging
from fastapi import HTTPException, status
from fastapi.responses import JSONResponse
from typing import Any


# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class APIException(HTTPException):
    """Custom API exception class"""
    
    def __init__(self, status_code: int, detail: Any):
        super().__init__(status_code=status_code, detail=detail)
        logger.error(f"API Exception: {status_code} - {detail}")


class BusinessLogicException(Exception):
    """Custom business logic exception"""
    
    def __init__(self, message: str):
        self.message = message
        super().__init__(self.message)
        logger.error(f"Business Logic Exception: {message}")


# Error handlers
def handle_api_exception(request, exc: APIException):
    """Global handler for API exceptions"""
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )


def log_info(message: str):
    """Log an informational message"""
    logger.info(message)


def log_error(message: str):
    """Log an error message"""
    logger.error(message)


def log_warning(message: str):
    """Log a warning message"""
    logger.warning(message)


def log_debug(message: str):
    """Log a debug message"""
    logger.debug(message)