from fastapi import FastAPI

app = FastAPI(
    title="Veriphy API",
    description="Backend API for the Veriphy student identity verification system.",
    version="0.1.0",
)


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "veriphy-api",
    }