from fastapi import APIRouter, HTTPException, Depends, Form 
from database.database import get_db
from sqlalchemy.orm import Session
from models.userModel import login as userLogin
from models.userModel import userBase as userRegister
from schemas.userSchema import User
from auth import createToken, authenticateUser as authenticate_user


auth = APIRouter()


@auth.post("/login")
async def login_route(username: str =Form(...),
                      password: str =Form(...),
                        db: Session = Depends(get_db)   ):
    user = authenticate_user(db,username, password)
    if not user:
        print (user)
        raise HTTPException(status_code=400, detail="Invalid credentials")
    
    token_data = {
        "sub": user.email,
        "role": user.role,
        "id": user.id
    }
    print (createToken(token_data))
    token = createToken(token_data)
    
    return {"access_token": token, "token_type": "bearer"}
    


@auth.post("/register")
async def register_route(newUser: userRegister, db: Session = Depends(get_db)):
  new = User(
    email=newUser.email,
    phone=newUser.phone,
    name=newUser.name,
    lastName=newUser.lastName,
    password=newUser.password, 
    role = newUser.role
    )
  existing = db.query(User).filter((User.email == new.email)).first()
  if existing:
    raise HTTPException(status_code=400, detail="User with that email already exists")
  db.add(new)
  db.commit()
  db.close()
  raise HTTPException(status_code=201, detail="User registered successfully")


