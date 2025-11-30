from fastapi import HTTPException, Depends
from jose import JWTError, jwt
from schemas.userSchema import User 
from fastapi.security import OAuth2PasswordBearer
import os 
from dotenv import load_dotenv     
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

load_dotenv()
SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = os.getenv("ALGORITHM")

 


def createToken (data:dict):
    to_enconde = data.copy()
    enconde_jwt = jwt.encode(to_enconde, SECRET_KEY, algorithm=ALGORITHM)
    return enconde_jwt


def authenticateUser(db, email: str, password: str):
      
     user = db.query(User).filter(User.email == email, User.password == password).first()

     return user


def decodeToken(token: str = Depends(oauth2_scheme)):
    if not token:
         print ("No token provided")
    try:
       payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
       username: str  = payload.get("sub")
       role = payload.get("role")
       id = payload.get("id")
       if username is None or role is None:
            raise HTTPException(status_code=401, detail="Invalided credentials")
       return {"role":role, "id": id}       
    except JWTError:
            print (token)
            print (JWTError)
            raise HTTPException(
                 status_code=401,
                        

             detail="Token inválido",
            )
    

def  requireRole (role:list[str]):
     def roleCheker (token: dict = Depends(decodeToken)):
          if token["role"] not in role:
                raise HTTPException(status_code=403, detail="DONT HAVE PERMISSION FOR THIS ROUTE")
          return token
     return roleCheker
         

          