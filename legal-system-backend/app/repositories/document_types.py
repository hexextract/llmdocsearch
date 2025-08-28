from sqlalchemy.orm import Session
from app.models import DocumentType

DEFAULT_DOCUMENT_TYPES = ["Case", "Hearing", "Order"]

def create_default_document_types(db: Session, user_id: int):
    """Create default document types for a user if they don't already exist."""
    for doc_type in DEFAULT_DOCUMENT_TYPES:
        existing_type = db.query(DocumentType).filter_by(name=doc_type, user_id=user_id).first()

        if not existing_type:
            new_type = DocumentType(name=doc_type, user_id=user_id)
            db.add(new_type)
    
    db.commit()
