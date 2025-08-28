from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.services.database import get_db
from app.controllers.document_controller import (
    create_document_handler,
    get_all_documents_handler,
    delete_document_handler,
    update_document_handler,
    get_document_handler
)
from app.schemas import DocumentCreate, DocumentUpdate

router = APIRouter()

@router.post("/")
def create_document_api(document_data: DocumentCreate, db: Session = Depends(get_db)):
    return create_document_handler(document_data, db)

@router.get("/")
def get_all_documents(db: Session = Depends(get_db)):
    return get_all_documents_handler(db)

@router.delete("/{user_id}/{document_id}")
def delete_document_api(user_id: int, document_id: int, db: Session = Depends(get_db)):
    return delete_document_handler(user_id, document_id, db)

@router.put("/{user_id}/{document_id}", response_model=dict)
def update_document_api(
    user_id: int,
    document_id: int,
    document_data: DocumentUpdate,
    db: Session = Depends(get_db),
):
    return update_document_handler(user_id, document_id, document_data, db)

@router.get("/{user_id}/{document_id}")
def get_document_api(user_id: int, document_id: int, db: Session = Depends(get_db)):
    return get_document_handler(user_id, document_id, db)
