from sqlalchemy import Column, Integer, String, Enum
from database.database import Base
from models.userModel import roles

#THIS IS THE TABLE USER FROM THE DATABASE
class User(Base):   
    __tablename__ = "user"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    phone = Column(String(15), unique=True)
    name = Column(String, index=True)
    lastName = Column(String)
    password = Column(String)
    role = Column(Enum(roles), nullable=False )  