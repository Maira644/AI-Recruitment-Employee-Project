# 🤖 AI Recruitment Employee

An AI-powered recruitment assistant that analyzes resumes against a job description using Google Gemini AI and provides an intelligent hiring recommendation.

---

## 📌 Project Overview

This project helps recruiters quickly evaluate candidates by comparing a resume with a job description.

The system extracts resume content, analyzes it using Google's Gemini AI, and generates:

- Candidate Profile
- Match Score
- Candidate Summary
- Matching Skills
- Missing Skills
- Strengths
- Weaknesses
- Recommended Interview Questions
- Final Hiring Recommendation

---

## ✨ Features

- Upload PDF/DOCX resumes
- AI Resume Analysis
- Match Score Calculation
- Candidate Profile Extraction
- Skills Comparison
- Candidate Summary
- Strengths & Weaknesses
- AI-generated Interview Questions
- Final Recruitment Recommendation
- Professional Dashboard UI

---

## 🛠 Tech Stack

### Frontend

- Next.js
- TypeScript
- Tailwind CSS
- Axios
- React Icons

### Backend

- FastAPI
- Python
- Google Gemini AI
- PyPDF2
- python-docx
- Uvicorn

---

## 📂 Project Structure

```
AI-Recruitment-Employee
│
├── backend
│   ├── app
│   ├── routes
│   ├── services
│   ├── utils
│   └── requirements.txt
│
├── frontend
│   ├── app
│   ├── components
│   ├── services
│   └── package.json
│
└── README.md
```

---

## 🚀 How to Run

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## 📊 AI Output

The system provides:

- Candidate Information
- Match Percentage
- Candidate Summary
- Matching Skills
- Missing Skills
- Strengths
- Weaknesses
- AI Interview Questions
- Final Recommendation

---

## 🔮 Future Improvements

- Authentication
- Candidate History
- Multiple Resume Comparison
- Database Integration
- Analytics Dashboard

---

## 👩‍💻 Author

**Maira Asghar**

BS Software Engineering

GitHub: https://github.com/Maira644

---

## 📄 License

This project is developed for educational and portfolio purposes.