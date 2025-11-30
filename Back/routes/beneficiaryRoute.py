from fastapi import APIRouter, HTTPException, Depends, UploadFile, File, Form
from database.database import get_db
from sqlalchemy.orm import Session
from models.beneficiaryModel import beneficiary as modelBeneficiary
from schemas.beneficiarySchema import Beneficiary
from auth import requireRole
import shutil
import os
import uuid
ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"]

beneficiarys = APIRouter()

UPLOAD_DIR = "images"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@beneficiarys.get("/beneficiarys")
async def get_beneficiarys(token: dict = Depends(requireRole(["donor", "admin"])), db: Session = Depends(get_db)):
    beneficiarys = db.query(Beneficiary).all()
    db.close()
    return beneficiarys

@beneficiarys.post("/add")
async def add_beneficiary(
    name: str = Form(...),
    idUser: int = Form(...),
    address: str = Form(...),
    description: str = Form(...),
    image: UploadFile = File(...),
    token: dict = Depends(requireRole(["admin", "donor"])),
    db: Session = Depends(get_db)
):
    # Validar tipo de imagen
    if image.content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(status_code=400, detail="Invalid image type. Only jpg, png, gif, webp allowed.")

    # Revisar si ya existe el beneficiario
    findBeneficiary = db.query(Beneficiary).filter(Beneficiary.name == name).first()
    if findBeneficiary:
        raise HTTPException(status_code=401, detail="Beneficiary already exists")

    # Crear beneficiario primero sin la imagen
    new = Beneficiary(
        name=name,
        idUser=idUser,
        address=address,
        description=description,
        image=""  # temporal
    )
    db.add(new)
    db.commit()
    db.refresh(new)  # obtener el id generado

    # Guardar imagen con name_id.ext
    file_ext = os.path.splitext(image.filename)[1]
    safe_name = name.replace(" ", "_")
    file_name = f"{safe_name}_{new.id}{file_ext}"
    file_path = os.path.join(UPLOAD_DIR, file_name)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(image.file, buffer)

    # Actualizar la ruta de la imagen en la DB
    new.image = file_path
    db.commit()
    db.close()

    return {"detail": "Beneficiary registered", "image_path": file_path}

@beneficiarys.delete("/deleteBeneficiary/{beneficiary_id}")
async def delete_beneficiary(beneficiary_id: int, token: dict = Depends(requireRole(["donor", "admin"])), db: Session = Depends(get_db)):
    findBeneficiary = db.query(modelBeneficiary).filter(modelBeneficiary.id == beneficiary_id).first()
    if not findBeneficiary:
        raise HTTPException(status_code=404, detail="Beneficiary doesn't exist")
    
    if findBeneficiary.idUser != token["id"] and token["role"] != "admin":
        return {"detail": "This beneficiary doesn't belong to this user"}

    # Opcional: eliminar imagen del servidor
    if findBeneficiary.image_path and os.path.exists(findBeneficiary.image_path):
        os.remove(findBeneficiary.image_path)

    db.delete(findBeneficiary)
    db.commit()
    db.close()
    return {"detail": "Beneficiary deleted"}
