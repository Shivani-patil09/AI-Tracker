from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.calendar import router as calendar_router
from app.routes.life_data import router as life_data_router
from app.database import connect_to_mongo

app = FastAPI(title="AI Life Companion Orchestrator")
@app.on_event("startup")
def startup():
    connect_to_mongo()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten this later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(calendar_router)
app.include_router(life_data_router)

@app.get("/")
def root():
    return {
        "message": "Orchestrator running"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }