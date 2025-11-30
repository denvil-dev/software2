from sqlalchemy import Column, Integer, String
from database.database import Base

#THIS IS THE TABLE BENEFICIARY FROM THE DATABASE

class Beneficiary(Base):   
    __tablename__ = "beneficiary"
    id = Column(Integer, primary_key=True, index=True, unique=True)
    idUser = Column(Integer, index=True)

    name = Column(String, unique=True, index=True)
    address = Column(String, index=True)    
    description = Column(String, index=True)    
    image = Column(String, index=True)    

    
