from pydantic import BaseModel, EmailStr
from typing import List, Optional

class UserCreate(BaseModel):
    fullname: str
    email: EmailStr
    phone_number: str
    address: str

class UserUpdate(BaseModel):
    fullname: str
    email: str
    phone_number: str
    address: str
    document_types: List[str]

class UserCreateWithTypes(BaseModel):
    fullname: str
    email: Optional[str] = ""
    phone_number: Optional[str] = ""
    address: Optional[str] = ""
    document_types: Optional[List[str]] = []