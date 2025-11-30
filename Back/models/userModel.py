from pydantic import BaseModel, EmailStr, Field 
from enum import Enum

class roles (str, Enum):
    admin = "admin"
    donor = "donor"
    beneficiary = "beneficiary"
    auditor = "auditor"



class userBase(BaseModel):
    email: EmailStr
    phone: str = Field (..., min_length=10, max_length=15)
    name: str = Field(..., min_length=3, max_length=20)
    lastName: str = Field(..., min_length=3, max_length=20)
    password: str = Field(..., min_length=6, max_length=16)
    role:  str


    class Config:
        orm_mode = True

class login(BaseModel):
    email: str = Field(..., min_length=3, max_length=50)
    password: str = Field(..., min_length=3, max_length=100)

    class Config:
        orm_mode = True