"""
Generate embeddings for existing documents in the database
This enables AI search functionality
"""

import os
import asyncio
from app.models import Document, DocumentEmbedding
from app.services.database import SessionLocal
from langchain_openai import OpenAIEmbeddings
from dotenv import load_dotenv
from sqlalchemy import text

load_dotenv()

def generate_embeddings_for_documents():
    """Generate embeddings for all documents that don't have them"""
    db = SessionLocal()
    
    try:
        embeddings = OpenAIEmbeddings(
            api_key=os.getenv("OPENAI_API_KEY"),
            model=os.getenv("EMBEDDING_MODEL")
        )
        
        documents = db.query(Document).outerjoin(DocumentEmbedding).filter(
            DocumentEmbedding.document_id.is_(None)
        ).all()
        
        for document in documents:
            
            text_to_embed = f"{document.title}\n\n{document.content}"
            
            try:
                doc_embedding = embeddings.embed_query(text_to_embed)
                
                embedding_record = DocumentEmbedding(
                    document_id=document.id,
                    embedding=doc_embedding
                )
                
                db.add(embedding_record)
                db.flush()
                
            except Exception as e:
                continue
        
        db.commit()
        
        test_query = "payment terms"
        query_embedding = embeddings.embed_query(test_query)
        
        result = db.execute(text(f"""
        SELECT d.title, 1 - (e.embedding <#> ARRAY{query_embedding}::vector) AS similarity
        FROM document_embeddings e
        JOIN documents d ON e.document_id = d.id
        ORDER BY similarity DESC
        LIMIT 3
        """)).fetchall()
        
    except Exception as e:
        db.rollback()
        raise e
    finally:
        db.close()

if __name__ == "__main__":
    generate_embeddings_for_documents()