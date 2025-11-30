from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from routes import beneficiaryRoute, donationRoute, authRoute , userRoute
from fastapi.staticfiles import StaticFiles
app = FastAPI()

origins = [
    "http://localhost.tiangolo.com",
    "https://localhost.tiangolo.com",
    "http://localhost",
    "http://localhost:5173",
    "http://127.0.0.1:5500"
]
app = FastAPI(
    title="System for gestion of donation",
    description="Software for the implementation and follow of voluntered donation",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.mount("/images", StaticFiles(directory="images"), name="images")

app.include_router(authRoute.auth, prefix="/auth")
app.include_router(userRoute.user, prefix="/user")
app.include_router(beneficiaryRoute.beneficiarys, prefix="/beneficiary")
app.include_router(donationRoute.donationRoute, prefix="/donation")
@app.get("/")
async def main():
    return {"message": "Hello World"}


@app.get("/debug-headers")
async def debug_headers(request: Request):
    return {"headers": dict(request.headers)}