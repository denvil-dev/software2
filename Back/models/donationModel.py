from pydantic import BaseModel, EmailStr, Field 



class donationBase(BaseModel):
    name: str = Field(..., min_length=3, max_length=50)
    idDonor: int 
    type: str
    idBeneficiary: int    
    amount: float = Field(..., gt=0)
    status: str


    class Config:
        orm_mode = True
 