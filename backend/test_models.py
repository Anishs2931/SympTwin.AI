"""Quick check — which Gemini models work for this API key?"""
from dotenv import load_dotenv
load_dotenv(".env.local")

import os
from google import genai

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

models = [
    "gemini-2.0-flash-lite",
    "gemini-2.0-flash",
    "gemini-1.5-flash-latest",
    "gemini-1.5-flash-8b",
    "gemini-2.5-flash",
    "gemini-pro",
    "gemini-1.5-pro",
]

for m in models:
    try:
        r = client.models.generate_content(model=m, contents="say hi in 3 words")
        print(f"OK : {m}  ->  {r.text.strip()[:40]}")
    except Exception as e:
        print(f"FAIL: {m}  ->  {type(e).__name__}: {str(e)[:100]}")
