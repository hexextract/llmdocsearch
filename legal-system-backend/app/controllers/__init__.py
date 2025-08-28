from .user_controller import (
    create_user_handler,
    get_user_handler,
    get_all_users_handler,
    update_user_handler,
    delete_user_handler
)
from .document_controller import (
    create_document_handler,
    get_all_documents_handler,
    delete_document_handler,
    update_document_handler,
    get_document_handler
)
from .document_type_controller import get_document_types_by_user_handler
from .dashboard_controller import get_dashboard_data_handler
from .chat_controller import chat_handler, get_relevant_documents, generate_answer

__all__ = [
    # User handlers
    "create_user_handler",
    "get_user_handler",
    "get_all_users_handler",
    "update_user_handler",
    "delete_user_handler",
    # Document handlers
    "create_document_handler",
    "get_all_documents_handler",
    "delete_document_handler",
    "update_document_handler",
    "get_document_handler",
    # Document type handlers
    "get_document_types_by_user_handler",
    # Dashboard handlers
    "get_dashboard_data_handler",
    # Chat handlers
    "chat_handler",
    "get_relevant_documents",
    "generate_answer"
]