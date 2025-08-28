from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.services.database import get_db
from app.controllers.user_controller import (
    create_user_handler,
    get_user_handler,
    get_all_users_handler,
    update_user_handler,
    delete_user_handler
)
from app.schemas import UserCreateWithTypes, UserUpdate

router = APIRouter()

@router.post("/", response_model=dict)
def create_user_api(user_data: UserCreateWithTypes, db: Session = Depends(get_db)):
    return create_user_handler(user_data, db)

@router.get("/{user_id}", response_model=dict)
def get_user_api(user_id: int, db: Session = Depends(get_db)):
    return get_user_handler(user_id, db)

@router.get("/", response_model=list)
async def get_all_users_api(db: Session = Depends(get_db)):
    return get_all_users_handler(db)

@router.put("/{user_id}", response_model=dict)
def update_user_api(user_id: int, updated_data: UserUpdate, db: Session = Depends(get_db)):
    return update_user_handler(user_id, updated_data, db)

@router.delete("/{user_id}", response_model=dict)
def delete_user_api(user_id: int, db: Session = Depends(get_db)):
    return delete_user_handler(user_id, db)
