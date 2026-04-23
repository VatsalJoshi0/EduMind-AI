import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")
print(f"Key loaded: {api_key}")

try:
    genai.configure(api_key=api_key)
    model = genai.GenerativeModel("gemini-1.5-flash")
    resp = model.generate_content("Hello! What is 2+2?")
    print("SUCCESS: ", resp.text)
except Exception as e:
    print("API ERROR: ", repr(e))
