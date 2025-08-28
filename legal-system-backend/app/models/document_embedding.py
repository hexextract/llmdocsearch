from sqlalchemy import Column, Integer, DateTime, func, ForeignKey
from sqlalchemy.orm import relationship
from pgvector.sqlalchemy import Vector
from .base import Base

class DocumentEmbedding(Base):
    __tablename__ = "document_embeddings"

    id = Column(Integer, primary_key=True, index=True)
    document_id = Column(Integer, ForeignKey(
        "documents.id", ondelete="CASCADE"), nullable=False, unique=True)
    embedding = Column(Vector(1536), nullable=False)
    created_at = Column(DateTime, server_default=func.now())

    document = relationship("Document", backref="embedding_data")