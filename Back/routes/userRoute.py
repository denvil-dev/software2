from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database.database import get_db
from schemas.userSchema import User
from auth import requireRole
from models.userModel import userBase
from auth import decodeToken
user = APIRouter()

@user.get("/users")
async def get_users(token: dict =  Depends (requireRole(["admin"])), db: Session = Depends(get_db)):
    users = db.query(User).all()
    db.close()
    return users

@user.get("/me")
async def get_me(token: dict = Depends(decodeToken), db: Session = Depends(get_db)):
    user_id = token["id"]

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return {
        "id": user.id,
        "name": user.name,  
        "email": user.email,    
        "role": user.role,
        "created_at": user.created_at if hasattr(user, "created_at") else None
    }
@user.post("/add")
async def add_user(newUser:userBase,token: dict =  Depends (requireRole(["admin"])), db: Session = Depends (get_db)):
   
    findUser = db.query(User).filter((User.email ==newUser.email)).first()

    if findUser:
        raise HTTPException(status_code=401, detail="EMAIL ALREADY REGISTER")
    new = User(
        username=newUser.username,  
        email=newUser.email,
        name=newUser.name,
        lastName=newUser.last_name,
        phone = newUser.phone,
        password=newUser.password,  
        role= newUser.role,
        )   
    db.add(new)
    db.commit()
    db.close()
    raise HTTPException(status_code=200, detail="REGISTERED")

@user.put("/update")
def update_user(
    id: int,
    newUser: userBase,
    token: dict = Depends(requireRole(["admin", "user","donor"])),
    db: Session = Depends(get_db)
):
    # 1. Buscar usuario
    user = db.query(User).filter(User.id == id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # 2. Validar permisos
    if token["id"] != id and token["role"] != "admin":
        raise HTTPException(status_code=403, detail="Not allowed")

    # 3. Actualizar campos
    user.username = newUser.username
    user.email = newUser.email
    user.name = newUser.name
    user.lastName = newUser.last_name
    user.password = newUser.password
    user.phone = newUser.phone
    user.role = newUser.role

    db.commit()
    db.refresh(user)

    return {"message": "User updated successfully", "user": user}

@user.delete("/delete/{id}")
async def delete_user(id: int,token: dict =  Depends (requireRole(["donor", "beneficiary", "admin"])), db: Session = Depends(get_db)):
    
    findUser = db.query(User).filter((User.id ==id)).first()
    if findUser:
             
        if (id != token ["id"] and token["role"]!="admin"):
              return {"detail": "This is not your user"}  
        db.delete(findUser)
        db.commit()
        db.close()
        
        raise HTTPException(status_code=200, detail="USER DELETED")
    
    raise HTTPException(status_code=404, detail="NOT EXIST")
