from pydantic import BaseModel, EmailStr

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    is_admin: bool = False   # 👈 NEW

class UserLogin(BaseModel):
    email: EmailStr
    password: str
