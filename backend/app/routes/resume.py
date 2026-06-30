from fastapi import APIRouter, UploadFile, File, Form, HTTPException
import shutil
import os

from app.services.parser import extract_text
from app.services.gemini import generate_response
from app.utils.prompt import PROMPT_TEMPLATE

router = APIRouter()

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@router.post("/analyze")
async def analyze_resume(
    job_description: str = Form(...),
    file: UploadFile = File(...)
):
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    resume_text = extract_text(file_path)

    prompt = PROMPT_TEMPLATE.format(
        job_description=job_description,
        resume_text=resume_text
    )

    result = generate_response(prompt)

    # Handle Gemini errors
    if "error" in result:
        raise HTTPException(
            status_code=503,
            detail=result["error"]
        )

    score = int(result.get("match_score", 0))

    if score >= 80:
        result["recommendation"] = "Recommended for Interview"
    elif score >= 60:
        result["recommendation"] = "Consider for Interview"
    else:
        result["recommendation"] = "Not Recommended"

    return result