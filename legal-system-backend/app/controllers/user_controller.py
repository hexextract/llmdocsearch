from fastapi import HTTPException
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from app.repositories.users import create_user, get_user, get_all_users, update_user, delete_user
from app.models import DocumentType
from typing import List, Optional
from app.schemas import UserCreateWithTypes, UserUpdate

def create_user_handler(user_data: UserCreateWithTypes, db: Session):
        try:
            user = create_user(db, user_data.fullname, user_data.email,
                               user_data.phone_number, user_data.address)

            if user_data.document_types:
                for doc_name in user_data.document_types:
                    db.add(DocumentType(name=doc_name, user_id=user.id))
                db.commit()

            return {"message": "User created successfully", "user_id": user.id}
        except IntegrityError:
            db.rollback()
            raise HTTPException(
                status_code=400, detail="A user with this email already exists")
        except Exception as e:
            db.rollback()
            raise HTTPException(
                status_code=500, detail=f"Error creating user: {str(e)}")

def get_user_handler(user_id: int, db: Session):
        user = get_user(db, user_id)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        document_types = [{"id": doc.id, "name": doc.name}
                          for doc in user.document_types]

        return {
            "id": user.id,
            "fullname": user.fullname,
            "email": user.email,
            "phone_number": user.phone_number,
            "address": user.address,
            "document_types": document_types,
        }

def get_all_users_handler(db: Session):
        try:
            users = get_all_users(db)
            return users
        except Exception as e:
            raise HTTPException(status_code=500, detail=str(e))

def update_user_handler(user_id: int, updated_data: UserUpdate, db: Session):
        try:
            user = get_user(db, user_id)
            if not user:
                raise HTTPException(status_code=404, detail="User not found")

            update_fields = updated_data.dict(exclude_unset=True)
            if "document_types" in update_fields:
                update_fields.pop("document_types")

            for key, value in update_fields.items():
                setattr(user, key, value)

            db.commit()
            db.refresh(user)

            if updated_data.document_types:
                db.query(DocumentType).filter(DocumentType.user_id ==
                                              user_id).delete(synchronize_session=False)

                new_doc_types = [
                    DocumentType(name=doc_name, user_id=user.id)
                    for doc_name in updated_data.document_types
                ]
                db.add_all(new_doc_types)
                db.commit()

            return {"message": "User updated successfully", "user_id": user.id}

        except IntegrityError:
            db.rollback()
            raise HTTPException(
                status_code=400, detail="A user with this email already exists")
        except Exception as e:
            db.rollback()
            raise HTTPException(status_code=500, detail=str(e))

def delete_user_handler(user_id: int, db: Session):
        try:
            user = delete_user(db, user_id)
            if not user:
                raise HTTPException(status_code=404, detail="User not found")
            return {"message": "User deleted successfully"}
        except Exception as e:
            db.rollback()
            raise HTTPException(status_code=500, detail=str(e))