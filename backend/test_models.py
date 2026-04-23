import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

genai.configure(api_key=api_key)

try:
    print("Testing gemini-1.5-flash-latest:")
    m1 = genai.GenerativeModel("gemini-1.5-flash-latest")
    print(m1.generate_content("hello").text)
except Exception as e:
    print(e)

try:
    print("\nTesting gemini-pro:")
    m2 = genai.GenerativeModel("gemini-pro")
    print(m2.generate_content("hello").text)
except Exception as e:
    print(e)
