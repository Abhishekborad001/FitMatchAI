# backend/app.py

from fastapi import FastAPI, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from resume_utils import load_resume, compute_similarity, generate_review

app = FastAPI()

# Allow frontend to access API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Update to  frontend URL in production
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/review")
async def review_resume(file: UploadFile, job_desc: str = Form(...)):
    resume_text = load_resume(file.file)
    score = compute_similarity(resume_text, job_desc)
    review = generate_review(resume_text, job_desc, score)
    return {
        "similarity_score": round(float(score), 2),
        "review": review
    }
