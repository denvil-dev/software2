from pydantic import BaseModel, EmailStr, Field 



class beneficiary(BaseModel):
    name: str = Field(..., min_length=3, max_length=50)
    idUser: int
    address: str = Field(..., min_length=3, max_length=100)
    description: str 
    image: str


    class Config:
        orm_mode = True
 