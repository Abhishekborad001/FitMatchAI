from dotenv import load_dotenv
import numpy as np
from huggingface_hub import InferenceClient
from numpy import dot
from numpy.linalg import norm
import pdfplumber
import os
from groq import Groq

load_dotenv()
hf_api_key = os.getenv("HF_API_KEY")
groq_api_key = os.getenv("GROQ_API_KEY")

# Initialize clients
hf_client = InferenceClient(token=hf_api_key)
groq_client = Groq(api_key=groq_api_key)

def load_resume(file):
    """
    Extract text from a PDF resume file object.
    """
    text = ""
    with pdfplumber.open(file) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
    return text.strip()

def compute_embeddings(texts, hf_client=hf_client):
    """
    Generate embeddings for a list of texts using sentence-transformers.
    """
    embeddings = hf_client.feature_extraction(
        texts,
        model="sentence-transformers/all-MiniLM-L6-v2"
    )
    return np.array(embeddings, dtype="float32")

def compute_similarity(resume_text, job_desc, hf_client=hf_client):
    """
    Compute cosine similarity between resume and job description.
    """
    v1, v2 = compute_embeddings([resume_text, job_desc], hf_client)
    similarity = dot(v1, v2) / (norm(v1) * norm(v2))
    return similarity

def generate_review(resume_text, job_desc, score, groq_client=groq_client):
    """
    Generate structured resume review using Groq LLM.
    """
    prompt = f"""
    Job Description:
    {job_desc}

    Resume:
    {resume_text}

    Resume-Job Match Score: {score:.2f}

    Provide a detailed review with:
    1. Strengths of this resume for the given job.
    2. Weaknesses or gaps compared to the job description.
    3. Overall verdict on hiring potential.
    """

    response = groq_client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.4
    )

    return response.choices[0].message.content.strip()
