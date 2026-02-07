# 🏥 SympTwin AI - A Living Symptom Digital Twin

**Your Personal AI-Powered Symptom Analyzer with Doctor Appointment & Emergency Support**

---

## 📋 Project Overview

SympTwin AI is a hackathon project designed to help users understand their health symptoms better by creating a personalized "digital twin" of their health status. Instead of relying on unreliable symptom checkers or wasting time on unnecessary doctor visits, SympTwin AI provides:

- **Intelligent symptom understanding** via conversational AI
- **Structured symptom fingerprints** for accurate pattern matching
- **Time-aware analysis** to track symptom evolution
- **Risk assessment** with Low/Medium/High confidence levels
- **Emergency detection** for life-threatening situations
- **Personalized recommendations** (Monitor / Consult Doctor / Emergency Care)
- **Doctor appointment booking** with flexible scheduling

---

## 📁 Project Structure

```
SympTwin AI/
│
├── frontend/
│   ├── index.html                 # Main static website
│   ├── css/
│   │   └── style.css              # Professional styling
│   └── js/
│       └── interactions.js        # UI interactions & form handling
│
├── backend/
│   ├── app.py                     # FastAPI backend (Phase 2)
│   ├── requirements.txt           # Python dependencies
│   ├── nlp_module.py              # NLP for symptom extraction (Phase 3)
│   ├── fingerprint_engine.py      # Symptom fingerprinting (Phase 4)
│   ├── digital_twin_engine.py     # Time-aware symptom tracking (Phase 5)
│   ├── risk_analysis.py           # Risk assessment logic (Phase 6)
│   ├── confidence_scoring.py      # Condition matching (Phase 7)
│   ├── emergency_logic.py         # Emergency detection (Phase 8)
│   ├── advice_engine.py           # Recommendations generation (Phase 9)
│   └── medical_knowledge.json     # Rule-based medical data
│
└── README.md                      # This file
```

---

## 🚀 How to Run

### Phase 1: Static Website (✅ COMPLETE)

The static website is ready to view! 

**Option 1: Python HTTP Server**
```powershell
cd c:\Users\Ashrith Maddi\Desktop\Peter\frontend
python -m http.server 8000
```
Then open: `http://localhost:8000`

**Option 2: VS Code Live Server Extension**
- Install "Live Server" extension in VS Code
- Right-click `index.html` → "Open with Live Server"

**Option 3: Any HTTP Server**
Use any web server (Node.js, PHP, etc.) to serve the `frontend/` directory.

---

## 📚 Phase-by-Phase Roadmap

### ✅ PHASE 1: STATIC WEBSITE (COMPLETE)
**Status:** Done  
**What:** Professional HTML/CSS/JS website showcasing all features

**Features included:**
- Hero section with project tagline
- Problem statement (4 cards)
- Solution overview
- 6 detailed core features with examples
- Doctor appointment booking form
- Emergency help UI with action buttons
- System architecture visualization
- Future scope section
- Medical disclaimer & ethics guidelines
- Navigation bar with smooth scrolling

**Key Files:**
- `frontend/index.html` (900+ lines, fully commented)
- `frontend/css/style.css` (650+ lines, responsive design)
- `frontend/js/interactions.js` (350+ lines, form validation & interactions)

---

### 📋 PHASE 2: BACKEND SETUP (Next)
**What:** FastAPI backend with basic endpoints

**API Endpoints to implement:**
- `POST /symptom-input` - Accept raw symptom text
- `POST /appointment-booking` - Process booking form
- `POST /emergency-alert` - Handle emergency scenarios

**What we'll build:**
- FastAPI application structure
- Database connection (SQLite initially)
- CORS configuration
- Basic error handling

---

### 🤖 PHASE 3: NLP MODULE
**What:** Extract structured data from symptom text

**Capabilities:**
- Parse symptom name, duration, severity
- Identify triggers and relief methods
- Extract time references ("2 days", "this week", etc.)
- Handle natural language variations

**Example:**
```
Input: "I've had a burning chest pain for 2 days. It gets worse when I breathe deeply."
Output: {
  "symptom": "chest pain",
  "duration": 48 hours,
  "intensity": 7,
  "triggers": ["deep breathing"],
  "relief": []
}
```

---

### 👆 PHASE 4: SYMPTOM FINGERPRINT ENGINE
**What:** Convert NLP output into structured fingerprints

**Fingerprint structure:**
```json
{
  "symptom_id": "unique_id",
  "user_id": "session_id",
  "symptom_name": "chest pain",
  "intensity_score": 7,
  "duration_hours": 48,
  "frequency": "continuous",
  "triggers": ["deep breathing", "physical activity"],
  "relief_methods": ["rest", "antacids"],
  "timestamp": "2026-02-06T14:30:00Z"
}
```

---

### 👥 PHASE 5: DIGITAL TWIN ENGINE
**What:** Maintain historical fingerprints and enable comparison

**Capabilities:**
- Store multiple fingerprints per user session
- Compare current vs. previous symptoms
- Detect recurring patterns
- Track temporal evolution

---

### 📊 PHASE 6: TIME-AWARE RISK ANALYSIS
**What:** Analyze symptom progression trends

**Output:**
- Trend: Improving / Stable / Worsening
- Risk Level: Low / Medium / High
- Progression explanation

---

### 🔍 PHASE 7: CONDITION CONFIDENCE SCORING
**What:** Match symptoms to possible conditions

**Output:**
```json
{
  "conditions": [
    {"name": "GERD", "confidence": 68},
    {"name": "Muscle Strain", "confidence": 45},
    {"name": "Anxiety", "confidence": 32}
  ]
}
```

---

### 🚨 PHASE 8: MEDICAL SAFETY & EMERGENCY LOGIC
**What:** Detect red-flag symptom combinations

**Red Flags:**
- Chest pain + shortness of breath + sweating
- Severe headache + stiff neck + fever
- Loss of vision + weakness on one side

**Action:** Override normal flow, recommend emergency care immediately

---

### 💊 PHASE 9: ADVICE & RECOMMENDATION ENGINE
**What:** Generate personalized recommendations

**Output:**
```json
{
  "possible_conditions": [...],
  "risk_level": "low",
  "home_care_advice": [...],
  "preventive_tips": [...],
  "recommendation": "monitor" // or "consult-doctor" or "emergency"
}
```

---

## 🎯 General Design Principles

1. **Safety First** - Emergency checks always override other logic
2. **Transparency** - Explain confidence levels, never claim certainty
3. **No Diagnosis** - Suggest possibilities, not definitive diagnoses
4. **Simplicity** - Rule-based logic before ML complexity
5. **Hackathon-Friendly** - Each phase is independently testable
6. **Privacy** - All health data encrypted and user-controlled

---

## 🏗️ Technology Stack

**Frontend:**
- HTML5, CSS3, Vanilla JavaScript
- No frameworks (hackathon-friendly)
- Responsive design (mobile-first)

**Backend:**
- Python 3.9+
- FastAPI (lightweight, fast)
- SQLite (easy setup, no external DB needed)

**NLP:**
- spaCy (lightweight NLP)
- RegEx patterns (for simple extraction)
- No heavy ML models initially

---

## 📖 Code Documentation

**Every file includes:**
- Section headers with clear separation
- Function documentation with JSDoc/docstring format
- Parameter and return type descriptions
- Inline comments for complex logic
- Example usage where helpful

---

## 🔒 Medical & Ethical Compliance

**Important Disclaimer:**
- This tool is **NOT** a medical diagnosis system
- Always consult licensed healthcare providers
- Emergency situations require immediate medical attention
- Privacy is protected through encryption
- No health data is shared without explicit consent

See `Medical Disclaimer & Ethical Guidelines` section in the website for full details.

---

## 🤝 Contributing to This Project

### Phase 1 (Static Website) - Complete ✅
- HTML structure with all sections ✅
- CSS styling with responsive design ✅
- JavaScript interactions & form validation ✅

### Phase 2 (Backend) - Ready to start
- Set up FastAPI project
- Create database models
- Implement API endpoints

### For Developers
1. Each phase is independent and testable
2. Code is heavily commented for hackathon judges
3. Follow existing patterns for consistency
4. Test each phase before moving to the next

---

## 📝 Next Steps

**Immediate (Phase 2):**
1. Create `backend/app.py` with FastAPI
2. Define database models
3. Connect frontend form to backend API
4. Test appointment booking end-to-end

**Follow the phases in order for best results!**

---

## 🎓 Learning Resources

**For understanding this project:**
- FastAPI Docs: https://fastapi.tiangolo.com/
- spaCy NLP: https://spacy.io/
- Medical Terminology: https://www.nlm.nih.gov/

---

## 📞 Support

For questions about specific phases or implementation:
1. Check the phase documentation above
2. Review code comments in the corresponding files
3. Ensure each phase builds on previous work

---

## ⚖️ Legal Notice

SympTwin AI is a hackathon project for educational purposes. It is not intended to provide medical diagnosis or replace professional medical advice. Always consult qualified healthcare providers for medical concerns.

---

**Built with ❤️ for the hackathon. Good luck!**

*Last Updated: February 6, 2026*
