"""
SympTwin AI — Symptom Analysis Route
routes/symptom.py

Endpoints:
  POST /symptom-input   — Analyze symptoms via Gemini AI, store in MongoDB
  GET  /symptom-history  — Retrieve past analyses for the logged-in user
"""

from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime, timezone

from auth import get_current_user
from database import get_db
from gemini_service import analyze_symptoms

# ============================================================================
# Pydantic Models
# ============================================================================

class SymptomInput(BaseModel):
    symptom_text: str = Field(..., min_length=5, max_length=1000,
                              description="Raw symptom text from user (5-1000 chars)")


class PossibleCondition(BaseModel):
    name: str
    confidence: int = Field(..., ge=0, le=100)


class AnalysisResult(BaseModel):
    symptom_name: str
    intensity: int = Field(..., ge=1, le=10)
    duration_hours: int
    triggers: List[str] = []
    relief: List[str] = []
    possible_conditions: List[PossibleCondition] = []
    risk_level: str = "Low"
    recommendations: List[str] = []
    emergency: bool = False
    summary: str = ""


class SymptomResponse(BaseModel):
    status: str
    message: str
    analysis: Optional[AnalysisResult] = None
    timestamp: str


class HistoryItem(BaseModel):
    id: str
    symptom_text: str
    analysis: AnalysisResult
    timestamp: str


# ============================================================================
# Router
# ============================================================================

router = APIRouter(prefix="", tags=["Symptom Analysis"])

# ============================================================================
# POST /symptom-input
# ============================================================================

@router.post("/symptom-input", response_model=SymptomResponse)
async def handle_symptom_input(
    request: SymptomInput,
    user: dict = Depends(get_current_user),
):
    """
    Analyse symptoms with Gemini AI, persist the result in MongoDB,
    and return the structured analysis to the frontend.
    """
    try:
        print(f"📝 [{user['email']}] Symptom input: {request.symptom_text[:60]}...")

        # ---- Call Gemini AI ----
        ai_result = await analyze_symptoms(request.symptom_text)

        # ---- Build analysis model ----
        analysis = AnalysisResult(
            symptom_name=ai_result.get("symptom_name", "Unknown"),
            intensity=max(1, min(10, int(ai_result.get("intensity", 5)))),
            duration_hours=int(ai_result.get("duration_hours", 0)),
            triggers=ai_result.get("triggers", []),
            relief=ai_result.get("relief", []),
            possible_conditions=[
                PossibleCondition(**c) for c in ai_result.get("possible_conditions", [])
            ],
            risk_level=ai_result.get("risk_level", "Low"),
            recommendations=ai_result.get("recommendations", []),
            emergency=ai_result.get("emergency", False),
            summary=ai_result.get("summary", ""),
        )

        now = datetime.now(timezone.utc)
        ts = now.isoformat()

        # ---- Persist to MongoDB ----
        db = get_db()
        doc = {
            "user_id": user["id"],
            "symptom_text": request.symptom_text,
            "analysis": analysis.model_dump(),
            "timestamp": ts,
            "created_at": now,
        }
        await db.symptom_analyses.insert_one(doc)
        print(f"✅ Analysis stored for {user['email']}")

        return SymptomResponse(
            status="success",
            message="Symptom analyzed successfully",
            analysis=analysis,
            timestamp=ts,
        )

    except RuntimeError as e:
        # Gemini API key missing etc.
        print(f"❌ Config error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        print(f"❌ Error processing symptom: {e}")
        raise HTTPException(status_code=500, detail=f"Error: {e}")


# ============================================================================
# GET /symptom-history
# ============================================================================

@router.get("/symptom-history", response_model=List[HistoryItem])
async def get_symptom_history(user: dict = Depends(get_current_user)):
    """Return all past analyses for the authenticated user (newest first)."""
    db = get_db()
    cursor = db.symptom_analyses.find(
        {"user_id": user["id"]},
        {"_id": 1, "symptom_text": 1, "analysis": 1, "timestamp": 1},
    ).sort("created_at", -1)

    items: List[HistoryItem] = []
    async for doc in cursor:
        items.append(
            HistoryItem(
                id=str(doc["_id"]),
                symptom_text=doc["symptom_text"],
                analysis=AnalysisResult(**doc["analysis"]),
                timestamp=doc["timestamp"],
            )
        )
    return items
