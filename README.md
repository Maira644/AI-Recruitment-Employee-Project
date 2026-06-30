# 🤖 AI Recruitment Employee

An AI-powered Recruitment Assistant built with **Next.js**, **FastAPI**, and **Google Gemini AI** that automates the initial resume screening process.

The system compares a candidate's resume with a given job description and generates intelligent recruitment insights including candidate evaluation, skill matching, interview questions, and hiring recommendations.

---

# 📌 Project Overview

Recruiters often spend significant time manually reviewing resumes against job descriptions. This project automates the first stage of recruitment by leveraging Google's Gemini Large Language Model (LLM).

The application accepts:

- A Job Description
- A Candidate Resume (PDF/DOCX)

The backend extracts the resume content, constructs a structured AI prompt, and sends it to Gemini AI for analysis. The AI evaluates the candidate against the job requirements and returns structured hiring insights displayed in an interactive dashboard.

This project demonstrates practical integration of Large Language Models (LLMs) into a real-world recruitment workflow.

---

# ✨ Features

- Upload PDF and DOCX resumes
- Paste any Job Description
- Automatic Resume Parsing
- AI-powered Candidate Evaluation
- Candidate Match Score
- Candidate Summary Generation
- Matching Skills Detection
- Missing Skills Identification
- Strengths & Weaknesses Analysis
- AI-generated Interview Questions
- Intelligent Hiring Recommendation
- Modern Responsive Dashboard

---

# 🧠 AI Workflow

```text
Recruiter Uploads Resume
            │
            ▼
Resume Text Extraction
            │
            ▼
Job Description Processing
            │
            ▼
Prompt Engineering
            │
            ▼
Google Gemini AI
            │
            ▼
Structured JSON Response
            │
            ▼
Interactive Recruitment Dashboard
```

The AI performs multiple recruitment-related tasks in a single request:

- Resume understanding
- Skill comparison
- Candidate evaluation
- Match scoring
- Strength & weakness analysis
- Interview question generation
- Hiring recommendation

This simulates the role of an AI-powered Recruitment Assistant that helps automate the initial screening process.

---

# 🛠 Tech Stack

## Frontend

- Next.js
- TypeScript
- Tailwind CSS
- Axios
- React Icons

## Backend

- FastAPI
- Python
- Google Gemini API
- PyMuPDF
- python-docx
- Uvicorn

---

# 📂 Project Structure

```
AI-Recruitment-Employee-Project
│
├── backend
│   ├── app
│   │   ├── routes
│   │   ├── services
│   │   ├── utils
│   │   └── main.py
│   │
│   ├── uploads
│   ├── requirements.txt
│   └── .env
│
├── frontend
│   ├── app
│   ├── components
│   ├── public
│   ├── services
│   └── package.json
│
└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/Maira644/AI-Recruitment-Employee-Project.git

cd AI-Recruitment-Employee-Project
```

---

## Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env` file inside the backend directory:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Run the backend:

```bash
uvicorn app.main:app --reload
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Open:

```
http://localhost:3000
```

---

# 📡 API Endpoint

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/v1/resume/analyze` | Analyze Resume |
| GET | `/` | Health Check |
| GET | `/test-gemini` | Test Gemini Integration |

---

# 📊 AI Output

After analysis, the application generates:

- Candidate Information
- Match Score
- Candidate Summary
- Matching Skills
- Missing Skills
- Strengths
- Weaknesses
- AI-generated Interview Questions
- Final Hiring Recommendation

---

# 🔮 Future Improvements

- LangChain integration for modular AI workflows
- Support for multiple AI providers (OpenAI, Gemini, Anthropic)
- Resume Ranking System
- Recruiter Authentication
- Candidate History
- PostgreSQL Integration
- Email Notifications
- Cloud Deployment
- Analytics Dashboard

---

# 👩‍💻 Author

**Maira Asghar**

BS Software Engineering

GitHub:
https://github.com/Maira644

---

# 📄 License

This project was developed for educational, portfolio, and technical assessment purposes.
