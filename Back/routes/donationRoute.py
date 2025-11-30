from fastapi import APIRouter, HTTPException, Depends, Form
from database.database import get_db
from sqlalchemy.orm import Session
from models.donationModel import donationBase
from schemas.donationSchema import Donation
from auth import requireRole




donationRoute = APIRouter()
@donationRoute.get("/myDonations")
async def myDonations(
    token: dict = Depends(requireRole(["donor", "beneficiary", "admin"])),
    db: Session = Depends(get_db)
):
    # Si es admin, ve todas las donaciones
    if token["role"] == "admin":
        donations = db.query(Donation).all()
    else:
        # Si es donor -> ver donaciones que él creó
        # Si es beneficiary -> ver donaciones que recibió
        donations = db.query(Donation).filter(
            (Donation.idDonor == token["id"]) | (Donation.idBeneficiary == token["id"])
        ).all()

    if not donations:
        return {"detail": "This user doesn't have donations"}

    return donations


@donationRoute.post("/add")
async def add_donation(newDonation: donationBase, token: dict = Depends(requireRole (["donor","admin","beneficiary"])),db: Session = Depends(get_db)):
   donation = Donation(
       name=newDonation.name,
         idDonor=newDonation.idDonor,
            type=newDonation.type,
            idBeneficiary= newDonation.idBeneficiary,
                amount=newDonation.amount,
                status = newDonation.status
                
   )
   db.add(donation)
   db.commit()
   db.close()
   return {"detail": "Donation added"}


@donationRoute.delete("/deleteDonation/{donation_id}")
async def delete_donation(donation_id: int, token: dict = Depends(requireRole (["donor", "admin"])), db: Session = Depends(get_db)):
    donation = db.query(Donation).filter(Donation.id == donation_id).first()
    if not donation:
        db.close()
        raise HTTPException(status_code=404, detail="Donation not found")
        
    if (donation.id != token ["id"] and token["role"]!="admin"):
        return {"detail": "This donation doesn't belong to this user"}
    

    db.delete(donation)
    db.commit()
    db.close()
    return {"detail": "Donation deleted"}