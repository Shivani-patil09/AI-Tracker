from fastapi import APIRouter

router = APIRouter(prefix="/life-data", tags=["Life Data"])


@router.get("/today")
def today(date: str):
    return {
        "water": 2.5,
        "sleep": 7.5,
        "steps": 8000,
        "mood": "Happy"
    }