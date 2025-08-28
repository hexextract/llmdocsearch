import os
from sqlalchemy.orm import Session
from app.models import Document, DocumentType, User, DocumentEmbedding
from langchain_openai import OpenAIEmbeddings
from dotenv import load_dotenv

load_dotenv()

embeddings = OpenAIEmbeddings(
    api_key=os.getenv("OPENAI_API_KEY"),
    model="text-embedding-ada-002"
)


def get_document_by_id(db: Session, user_id: int, document_id: int):
    """Fetch a specific document with document type and user details."""
    document = (
        db.query(Document)
        .join(DocumentType, Document.document_type_id == DocumentType.id)
        .join(User, Document.user_id == User.id)
        .filter(Document.user_id == user_id, Document.id == document_id)
        .first()
    )

    if not document:
        return None

    return {
        "id": document.id,
        "title": document.title,
        "content": document.content,
        "document_type": document.document_type.name,
        "user": {
            "user_id": document.user.id,
            "name": document.user.fullname
        }
    }


def save_document_embedding(db: Session, doc_id: int, content: str):
    embed_vector = embeddings.embed_query(content)

    print(f"Generated Embedding: {embed_vector[:5]}...")

    if not embed_vector or len(embed_vector) != 1536:
        raise ValueError("Embedding generation failed!")

    existing_embedding = db.query(DocumentEmbedding).filter_by(
        document_id=doc_id).first()

    if existing_embedding:
        existing_embedding.embedding = embed_vector
    else:
        new_embedding = DocumentEmbedding(
            document_id=doc_id,
            embedding=embed_vector
        )
        db.add(new_embedding)

    db.commit()
    return True


def remove_document_embedding(db: Session, doc_id: int):
    embedding = db.query(DocumentEmbedding).filter_by(
        document_id=doc_id).first()
    if embedding:
        db.delete(embedding)
        db.commit()
    return True

def create_document(db: Session, title: str, content: str, document_type_name: str, user_id: int):
    document_type = db.query(DocumentType).filter_by(
        name=document_type_name, user_id=user_id).first()

    if not document_type:
        raise ValueError("Invalid document type for this user")

    new_document = Document(
        title=title,
        content=content,
        document_type_id=document_type.id,
        user_id=user_id
    )
    db.add(new_document)
    db.commit()
    db.refresh(new_document)

    save_document_embedding(db, new_document.id, content)

    return new_document

def delete_document(db: Session, user_id: int, document_id: int):
    document = db.query(Document).filter_by(
        id=document_id, user_id=user_id).first()

    if not document:
        raise ValueError("Document not found or unauthorized to delete")

    remove_document_embedding(db, document_id)

    db.delete(document)
    db.commit()

    return {"message": "Document and its embeddings successfully deleted"}

def update_document(db: Session, user_id: int, document_id: int, title: str = None, content: str = None, document_type: str = None):
    document = db.query(Document).filter_by(
        id=document_id, user_id=user_id).first()

    if not document:
        raise ValueError("Document not found or unauthorized to update")

    if document_type:
        document_type_obj = db.query(DocumentType).filter_by(
            name=document_type, user_id=user_id).first()

        if not document_type_obj:
            raise ValueError("Invalid document type for this user")

        document.document_type_id = document_type_obj.id

    if title:
        document.title = title

    content_updated = False
    if content:
        document.content = content
        content_updated = True

    db.commit()
    db.refresh(document)

    if content_updated:
        save_document_embedding(db, document_id, document.content)

    return document
