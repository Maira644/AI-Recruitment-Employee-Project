from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.services.gemini import generate_response
from app.routes.resume import router as resume_router

app = FastAPI(
    title="AI Recruitment Employee API",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    resume_router,
    prefix="/api/v1/resume",
    tags=["Resume"]
)


@app.get("/")
def home():
    return {
        "message": "AI Recruitment Employee API is Running!"
    }


@app.get("/test-gemini")
def test_gemini():
    response = generate_response("Say Hello! My Gemini API is working.")
    return {
        "response": response
    }