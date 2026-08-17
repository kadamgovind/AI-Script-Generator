from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# ✅ Correct import (IMPORTANT)
from ai_engine import generate_content


app = FastAPI(
    title="AI Reel Content Generator",
    description="Generate captions, scripts, and news using AI",
    version="1.0"
)

# ✅ Enable CORS (frontend ke liye)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # production me specific domain use karo
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Request model
class RequestData(BaseModel):
    topic: str
    type: str   # caption / script / news


# ✅ Test route
@app.get("/")
def home():
    return {"message": "AI Reel Tool Backend Running 🚀"}


# ✅ Main API
@app.post("/generate")
async def generate(data: RequestData):
    try:
        result = generate_content(data.topic, data.type)

        return {
            "status": "success",
            "data": result
        }

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }