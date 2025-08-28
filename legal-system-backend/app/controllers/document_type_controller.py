from sqlalchemy.orm import Session
from app.models import DocumentType

def get_document_types_by_user_handler(user_id: int, db: Session):
    document_types = db.query(DocumentType).filter(DocumentType.user_id == user_id).all()
    return [{"id": dt.id, "name": dt.name} for dt in document_types]