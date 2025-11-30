from sqlalchemy import Column, Integer, String,Float, ForeignKey
from database.database import Base

#THIS IS THE TABLE DONATION FROM THE DATABASE

class Donation(Base):   
    __tablename__ = "donation"
    id = Column(Integer, autoincrement=True, primary_key=True, index=True)
    name = Column(String,  index=True)
    description = Column(String)
    idDonor = Column(Integer, ForeignKey("user.id"))
    idBeneficiary = Column(Integer, ForeignKey("beneficiary.id"))
    amount = Column(Float, index=True)
    status = Column (String, index =True)
    type = Column(String)
