import os
import json

from dotenv import load_dotenv
import google.generativeai as genai
from google.api_core.exceptions import ResourceExhausted

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

genai.configure(api_key=api_key)

model = genai.GenerativeModel("gemini-2.5-flash")


def generate_response(prompt: str):
    try:
        response = model.generate_content(prompt)

        text = response.text.strip()

        if text.startswith("```json"):
            text = text.replace("```json", "").replace("```", "").strip()

        elif text.startswith("```"):
            text = text.replace("```", "").strip()

        return json.loads(text)

    except ResourceExhausted:
        return {
            "error": "Gemini API quota exceeded. Please try again later."
        }

    except json.JSONDecodeError:
        return {
            "error": "Gemini returned an invalid response."
        }

    except Exception as e:
        return {
            "error": str(e)
        }