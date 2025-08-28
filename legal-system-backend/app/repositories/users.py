from app.models import User, Document
from sqlalchemy.orm import Session
from sqlalchemy import func

def create_user(db: Session, fullname: str, email: str, phone_number: str, address: str):
    """Creates a new user and assigns default document types."""
    new_user = User(fullname=fullname, email=email,
                    phone_number=phone_number, address=address)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


def get_user(db: Session, user_id: int):
    """Fetches a user by their ID, including their document types."""
    return db.query(User).filter(User.id == user_id).first()


def get_all_users(db: Session):
    """Fetch all users with document count and creation date."""
    results = db.query(
        User.id,
        User.fullname,
        User.email,
        User.phone_number,
        User.address,
        func.count(User.documents).label("documents_length"),
        User.created_at
    ).outerjoin(User.documents).group_by(User.id).all()

    users_list = [
        {
            "id": user.id,
            "fullname": user.fullname,
            "email": user.email,
            "phone_number": user.phone_number,
            "address": user.address,
            "documents_length": user.documents_length,
            "created_at": user.created_at
        }
        for user in results
    ]

    return users_list


def update_user(db: Session, user_id: int, updated_data: dict):
    """Updates an existing user's information."""
    user = get_user(db, user_id)
    if not user:
        return None

    for key, value in updated_data.items():
        setattr(user, key, value)

    db.commit()
    db.refresh(user)
    return user


def delete_user(db: Session, user_id: int):
    """Deletes a user by their ID and related document types."""
    user = get_user(db, user_id)
    if not user:
        return None

    db.delete(user)
    db.commit()

    return user
