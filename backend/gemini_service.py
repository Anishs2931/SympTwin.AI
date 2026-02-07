"""
Gemini AI service — sends symptom text to Google Gemini and returns
structured analysis results.

Requires GEMINI_API_KEY environment variable.
"""

import asyncio
import os
import json
import re
from google import genai
from google.genai.errors import APIError

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")

# Models to try in order — if one is quota-exhausted the next is attempted
_MODELS = [
    "gemini-2.0-flash-lite",
    "gemini-2.0-flash",
    "gemini-2.5-flash-preview-05-20",
]

SYSTEM_PROMPT = """You are SympTwin AI, a medical symptom analysis assistant.
Analyze the user's symptom description and return a JSON object with EXACTLY this structure (no markdown, no code fences, just raw JSON):

{
  "symptom_name": "primary symptom identified",
  "intensity": 7,
  "duration_hours": 48,
  "triggers": ["trigger1", "trigger2"],
  "relief": ["relief1", "relief2"],
  "possible_conditions": [
    {"name": "Condition Name", "confidence": 75},
    {"name": "Another Condition", "confidence": 45}
  ],
  "risk_level": "Low",
  "recommendations": ["recommendation1", "recommendation2"],
  "emergency": false,
  "summary": "Brief 1-2 sentence clinical summary of the analysis."
}

Rules:
- intensity: integer 1-10
- duration_hours: integer, estimate from text (0 if not mentioned)
- triggers: list of strings, empty list if none mentioned
- relief: list of strings, empty list if none mentioned
- possible_conditions: 2-5 conditions with confidence 0-100, sorted descending
- risk_level: exactly one of "Low", "Medium", "High", "Critical"
- recommendations: 2-5 actionable next steps
- emergency: true only if symptoms suggest life-threatening condition
- summary: concise clinical summary

IMPORTANT: Return ONLY valid JSON, no extra text, no markdown formatting."""


def _get_client():
    """Create and return a Gemini client."""
    api_key = GEMINI_API_KEY or os.getenv("GEMINI_API_KEY", "")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY environment variable is not set")
    return genai.Client(api_key=api_key)


def _parse_json_response(text: str) -> dict:
    """Extract JSON from the model response, handling markdown fences."""
    cleaned = text.strip()
    cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
    cleaned = re.sub(r"\s*```$", "", cleaned)
    return json.loads(cleaned)


async def analyze_symptoms(symptom_text: str, max_retries: int = 2) -> dict:
    """
    Send symptom text to Gemini and return structured analysis.

    Tries each model in _MODELS. On a 429 rate-limit error it will:
      1. Wait the server-suggested delay (or 35 s default)
      2. Retry the same model once
      3. Then fall back to the next model in the list

    Args:
        symptom_text: Raw symptom description from user.
        max_retries: Retries per model on 429 errors.

    Returns:
        dict matching the JSON schema defined in SYSTEM_PROMPT.
    """
    client = _get_client()
    prompt = f"{SYSTEM_PROMPT}\n\nPatient symptom description:\n\"{symptom_text}\""

    last_error = None

    for model in _MODELS:
        for attempt in range(1, max_retries + 1):
            try:
                print(f"🤖 Trying {model} (attempt {attempt})...")
                response = client.models.generate_content(
                    model=model,
                    contents=prompt,
                )

                result = _parse_json_response(response.text)

                # Validate required keys with sensible defaults
                result.setdefault("symptom_name", "Unknown symptom")
                result.setdefault("intensity", 5)
                result.setdefault("duration_hours", 0)
                result.setdefault("triggers", [])
                result.setdefault("relief", [])
                result.setdefault("possible_conditions", [])
                result.setdefault("risk_level", "Low")
                result.setdefault("recommendations", [])
                result.setdefault("emergency", False)
                result.setdefault("summary", "")

                print(f"✅ Analysis complete via {model}")
                return result

            except APIError as e:
                last_error = e
                if e.code == 429:
                    # Extract retry delay from message, default 35s
                    delay = 35
                    match = re.search(r"retry in ([\d.]+)s", str(e))
                    if match:
                        delay = min(int(float(match.group(1))) + 2, 60)
                    print(f"⏳ {model} rate-limited — waiting {delay}s (attempt {attempt}/{max_retries})...")
                    await asyncio.sleep(delay)
                else:
                    print(f"❌ {model} API error {e.code}: {e}")
                    break  # non-429 error → skip to next model

            except Exception as e:
                last_error = e
                print(f"❌ {model} error: {e}")
                break  # skip to next model

        print(f"⚠️  {model} exhausted, trying next model...")

    raise RuntimeError(
        f"All Gemini models are quota-exhausted or unavailable. "
        f"Please wait a few minutes and try again. Last error: {last_error}"
    )
