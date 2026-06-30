PROMPT_TEMPLATE = """
You are an experienced HR recruiter and technical hiring manager.

Analyze the candidate's resume against the provided job description.

Job Description:
{job_description}

Resume:
{resume_text}

Your tasks:

1. Extract the following candidate details:
   - Candidate Full Name
   - Email Address
   - Phone Number
   - Highest Education
   - Current Experience or Professional Status

2. Compare the resume with the job description.

3. Give a match score from 0 to 100.

4. Write a professional candidate summary.

5. List:
   - Matching Skills
   - Missing Skills
   - Strengths
   - Weaknesses

6. Generate exactly 5 interview questions based on the candidate's profile.

7. Give one final recommendation:
   - Recommended for Interview
   - Recommended with Reservations
   - Not Recommended

If any personal information cannot be found in the resume, return "Not Available".

Return ONLY valid JSON in the following format.

{{
    "candidate_name": "",
    "email": "",
    "phone": "",
    "education": "",
    "experience": "",

    "match_score": 0,

    "candidate_summary": "",

    "matching_skills": [],

    "missing_skills": [],

    "strengths": [],

    "weaknesses": [],

    "interview_questions": [],

    "recommendation": ""
}}

Do not include markdown.

Do not wrap the JSON inside ```json.

Return ONLY valid JSON.
"""