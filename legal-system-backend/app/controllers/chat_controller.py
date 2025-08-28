from dotenv import load_dotenv
from fastapi import HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import text
from typing import List, Dict, Any, Optional
import os
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from app.models import Document, DocumentType, User, DocumentEmbedding
from app.schemas import ChatRequest, ChatResponse

load_dotenv()

embeddings = OpenAIEmbeddings(
    api_key=os.getenv("OPENAI_API_KEY"),
    model=os.getenv("EMBEDDING_MODEL")
)

def get_relevant_documents(db: Session, user_id: Optional[int], query: str, top_k: int = 1):
        query_embedding = embeddings.embed_query(query)
        embedding_array = str(query_embedding).replace('[', 'ARRAY[')

        if user_id is not None:
            sql_query = text(f"""
            SELECT d.id, d.title, d.content, u.fullname as user_name,
                   1 - (e.embedding <#> {embedding_array}::vector) AS similarity
            FROM document_embeddings e
            JOIN documents d ON e.document_id = d.id
            JOIN users u ON d.user_id = u.id
            WHERE d.user_id = :user_id
            ORDER BY similarity DESC
            LIMIT :limit
            """)
            
            result = db.execute(
                sql_query,
                {
                    "user_id": user_id,
                    "limit": top_k
                }
            ).fetchall()
        else:
            sql_query = text(f"""
            SELECT d.id, d.title, d.content, u.fullname as user_name,
                   1 - (e.embedding <#> {embedding_array}::vector) AS similarity
            FROM document_embeddings e
            JOIN documents d ON e.document_id = d.id
            JOIN users u ON d.user_id = u.id
            ORDER BY similarity DESC
            LIMIT :limit
            """)
            
            result = db.execute(
                sql_query,
                {
                    "limit": top_k
                }
            ).fetchall()

        relevant_docs = [
            {
                "id": row[0],
                "title": row[1],
                "content": row[2],
                "user_name": row[3],
                "similarity": float(row[4])
            }
            for row in result
        ]

        return relevant_docs

def generate_answer(query: str, relevant_docs: List[Dict[str, Any]], history: List[Dict[str, str]]):
        llm = ChatOpenAI(
            api_key=os.getenv("OPENAI_API_KEY"),
            temperature=0.2,
            model_name="gpt-4"  
        )

        formatted_history = ""
        for entry in history:
            if "user" in entry:
                formatted_history += f"Human: {entry['user']}\n"
            if "assistant" in entry:
                formatted_history += f"Assistant: {entry['assistant']}\n"

        documents_content = "\n\n".join([f"Document {i+1} ({doc['title']}): {doc['content']}"
                                        for i, doc in enumerate(relevant_docs)])

        prompt = f"""
        You are a legal assistant with access to the following documents:
        
        {documents_content}
        
        Previous conversation:
        {formatted_history}
        
        Based solely on the information in these documents, please answer the following question:
        {query}
        
        If the answer cannot be found in the documents, please respond with "I don't have enough information in the provided documents to answer this question."
        
        Your response must end with one of these indicators on a new line:
        "[SOURCES_USED: YES]" - if you used document information to answer
        "[SOURCES_USED: NO]" - if you provided a general response not based on the documents
        
        This indicator will be removed before showing the answer to the user.
        """

        answer = llm.invoke(prompt)
        content = answer.content

        sources_used = "YES" in content.split(
            "[SOURCES_USED:")[-1].split("]")[0] if "[SOURCES_USED:" in content else False

        cleaned_content = content.split("[SOURCES_USED:")[
            0].strip() if "[SOURCES_USED:" in content else content

        return cleaned_content, sources_used

def chat_handler(request: ChatRequest, db: Session):
        if request.user_id is not None:
            user = db.query(User).filter_by(id=request.user_id).first()
            if not user:
                raise HTTPException(status_code=404, detail="User not found")

        relevant_docs = get_relevant_documents(
            db, request.user_id, request.message)

        if not relevant_docs:
            return ChatResponse(
                answer="I don't have any documents related to your query. Please upload some relevant documents first.",
                sources=[]
            )

        answer, sources_used = generate_answer(
            request.message, relevant_docs, request.history)

        if sources_used:
            sources = [
                {
                    "id": doc["id"],
                    "title": doc["title"],
                    "user_name": doc["user_name"],
                    "similarity": doc["similarity"]
                }
                for doc in relevant_docs
            ]
        else:
            sources = []

        return ChatResponse(
            answer=answer,
            sources=sources
        )