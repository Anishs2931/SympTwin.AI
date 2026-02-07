"""
============================================================================
SympTwin AI - FastAPI Backend Main Application
============================================================================

This is the central entry point for all API requests.

Features:
- Initializes FastAPI application
- Configures CORS for frontend communication
- Registers all route modules
- Provides health check endpoint

To run:
    python -m uvicorn main:app --reload --port 8001

Then navigate to:
    - API: http://localhost:8001
    - Docs: http://localhost:8001/docs
    - ReDoc: http://localhost:8001/redoc

============================================================================
"""

# Load .env.local BEFORE any other imports that read env vars
from dotenv import load_dotenv
load_dotenv(".env.local")

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from database import connect_db, close_db
from routes import auth as auth_routes
from routes import symptom as symptom_routes

# ============================================================================
# 1. LIFESPAN EVENT HANDLER
# ============================================================================

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Handle startup and shutdown events."""
    print("🚀 SympTwin AI Backend is starting up...")
    await connect_db()
    yield
    await close_db()
    print("🛑 SympTwin AI Backend is shutting down...")

# ============================================================================
# 2. FASTAPI APP INITIALIZATION
# ============================================================================

# Create FastAPI instance with metadata
app = FastAPI(
    lifespan=lifespan,
    title="SympTwin AI Backend",
    description="API backend for SympTwin AI - Symptom analysis and doctor booking",
    version="0.1.0",
    docs_url="/docs",  # Swagger UI documentation
    redoc_url="/redoc"  # ReDoc documentation
)

# ============================================================================
# 2. CORS CONFIGURATION
# ============================================================================

# Define allowed origins
# During development, allow both localhost ports (8000 for frontend, 8001 for backend)
ALLOWED_ORIGINS = [
    "http://localhost:8000",
    "http://localhost:3000",
    "http://localhost:5173",      # Vite dev server
    "http://127.0.0.1:8000",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:5173",
]

# Add CORS middleware to allow cross-origin requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],           # Allow all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],           # Allow all headers
)

# ============================================================================
# 3. HEALTH CHECK ENDPOINT
# ============================================================================

@app.get("/health", tags=["Health"])
async def health_check():
    """
    Health check endpoint to verify backend is running.
    
    Returns:
        dict: Status message and version
    """
    return {
        "status": "healthy",
        "message": "SympTwin AI Backend is running",
        "version": "0.1.0"
    }

# ============================================================================
# 4. ROOT ENDPOINT
# ============================================================================

@app.get("/", tags=["Root"])
async def root():
    """
    Root endpoint with API information.
    
    Returns:
        dict: API documentation and available endpoints
    """
    return {
        "name": "SympTwin AI Backend",
        "version": "0.1.0",
        "description": "API for symptom analysis and doctor appointment booking",
        "documentation": "http://localhost:8001/docs",
        "redoc": "http://localhost:8001/redoc",
        "endpoints": {
            "health": "GET /health",
            "symptom_input": "POST /symptom-input",
            "appointment_booking": "POST /appointment-booking",
            "emergency_alert": "POST /emergency-alert"
        }
    }

# ============================================================================
# 5. ROUTE REGISTRATION
# ============================================================================

# Route registration
app.include_router(auth_routes.router)
app.include_router(symptom_routes.router)

# ============================================================================
# 6. ERROR HANDLING
# ============================================================================

@app.exception_handler(ValueError)
async def value_error_handler(request, exc):
    """
    Handle validation errors gracefully.
    """
    return JSONResponse(
        status_code=400,
        content={
            "error": "Validation Error",
            "detail": str(exc)
        }
    )

# ============================================================================
# END OF MAIN APPLICATION
# ============================================================================

# Notes for deployment:
# - In production, use a proper ASGI server like Gunicorn + Uvicorn
# - Store ALLOWED_ORIGINS in environment variables
# - Use .env file for sensitive configuration
# - Enable HTTPS/SSL for production
