from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.services.database import get_db
from app.controllers.document_type_controller import get_document_types_by_user_handler

router = APIRouter()

@router.get("/{user_id}")
def get_document_types_by_user(user_id: int, db: Session = Depends(get_db)):
    return get_document_types_by_user_handler(user_id, db)
