
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.services.database import get_db
from app.controllers.dashboard_controller import get_dashboard_data_handler

router = APIRouter()

@router.get("/")
def get_dashboard_data(db: Session = Depends(get_db)):
    return get_dashboard_data_handler(db)
