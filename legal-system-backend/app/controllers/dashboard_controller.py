from sqlalchemy.orm import Session
from app.models import User, Document

def get_dashboard_data_handler(db: Session):
    try:
        total_projects = db.query(User).count()
        total_documents = db.query(Document).count()

        return {
            "total_projects": total_projects,
            "total_documents": total_documents
        }
    except Exception as e:
        return {"error": f"Error fetching dashboard data: {str(e)}"}