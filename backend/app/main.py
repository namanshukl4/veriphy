from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.students import router as students_router
from app.routes.security_officers import router as security_officers_router
from app.routes.auth import router as auth_router
from app.routes.verification import router as verification_router
from app.routes.cases import router as cases_router
from app.routes.face import router as face_router

app = FastAPI(
    title="Veriphy API",
    description="Backend API for the Veriphy student identity verification system.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://project-veriphy-34g0iez53-veriphy1.vercel.app",
        "https://project-veriphy.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(students_router)
app.include_router(security_officers_router)
app.include_router(auth_router)
app.include_router(verification_router)
app.include_router(cases_router)
app.include_router(face_router)


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "veriphy-api",
    }

