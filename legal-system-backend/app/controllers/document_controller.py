from fastapi import HTTPException
from sqlalchemy.orm import Session
from app.models import Document, DocumentType, User
from app.repositories.documents import create_document, update_document, delete_document, get_document_by_id
from app.schemas import DocumentCreate, DocumentUpdate

def create_document_handler(document_data: DocumentCreate, db: Session):
        try:
            new_document = create_document(
                db,
                title=document_data.title,
                content=document_data.content,
                document_type_name=document_data.document_type,
                user_id=document_data.user_id
            )
            return {
                "message": "Document created successfully",
                "document_id": new_document.id
            }
        except ValueError as e:
            raise HTTPException(status_code=400, detail=str(e))
        except Exception as e:
            raise HTTPException(status_code=500, detail="Internal Server Error")

def get_all_documents_handler(db: Session):
        documents = (
            db.query(Document, DocumentType, User)
            .join(DocumentType, Document.document_type_id == DocumentType.id)
            .join(User, Document.user_id == User.id)
            .all()
        )

        if not documents:
            raise HTTPException(status_code=404, detail="No documents found")

        return [
            {
                "id": doc.Document.id,
                "title": doc.Document.title,
                "content": doc.Document.content,
                "document_type": doc.DocumentType.name,
                "created_at": doc.Document.created_at,
                "user": {
                    "user_id": doc.User.id,
                    "name": doc.User.fullname
                }
            }
            for doc in documents
        ]

def delete_document_handler(user_id: int, document_id: int, db: Session):
        try:
            delete_document(db, user_id, document_id)
            return {"message": "Document deleted successfully"}
        except ValueError as e:
            raise HTTPException(status_code=404, detail=str(e))
        except Exception as e:
            raise HTTPException(status_code=500, detail=str(e))

def update_document_handler(user_id: int, document_id: int, document_data: DocumentUpdate, db: Session):
        try:
            updated_doc = update_document(
                db,
                user_id,
                document_id,
                document_data.title,
                document_data.content,
                document_data.document_type
            )
            return {
                "message": "Document updated successfully",
                "document_id": updated_doc.id
            }
        except ValueError as e:
            raise HTTPException(status_code=400, detail=str(e))
        except Exception as e:
            raise HTTPException(status_code=500, detail=str(e))

def get_document_handler(user_id: int, document_id: int, db: Session):
        document = get_document_by_id(db, user_id, document_id)

        if not document:
            raise HTTPException(
                status_code=404,
                detail="Document not found for the provided user_id and document_id"
            )

        return document