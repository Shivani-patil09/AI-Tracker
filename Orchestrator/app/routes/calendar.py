from fastapi import APIRouter
from pydantic import BaseModel
from app.clients.calendar_client import CalendarClient
from app.repository.calendar_repository import CalendarRepository
from datetime import datetime
from app.mapper.calendar_mapper import (
    google_event_to_calendar_event,
    google_event_to_mongo_document,
)

router = APIRouter(prefix="/calendar", tags=["Calendar"])

calendar_client = CalendarClient()

class CompletionUpdate(BaseModel):
    completed: bool

class CalendarEventCreate(BaseModel):
    summary: str
    start: datetime
    end: datetime
    description: str | None = None
    location: str | None = None


@router.post("")
async def create_calendar_event(
    event: CalendarEventCreate,
):
    created_event = await calendar_client.create_event(
        event.model_dump(mode="json")
    )

    # Store the newly-created Google event in MongoDB
    repo = CalendarRepository()

    mongo_event = google_event_to_mongo_document(
        created_event
    )

    repo.upsert_event(mongo_event)

    mongo_doc = repo.get_event(
        created_event["id"]
    )

    return google_event_to_calendar_event(
        created_event,
        mongo_doc,
    )
  
@router.get("/range")
async def get_range(startDate: str, endDate: str):

    events = await calendar_client.get_events_in_range(
        startDate,
        endDate,
    )

    repo = CalendarRepository()

    frontend_events = []

    for event in events:
        mongo_event = google_event_to_mongo_document(event)
        repo.upsert_event(mongo_event)
        mongo_doc = repo.get_event(event["id"])
        frontend_events.append(
            google_event_to_calendar_event(event, mongo_doc)
        )

    return frontend_events

@router.put("/{event_id}/completion")
async def update_completion(
    event_id: str,
    body: CompletionUpdate,
):
    repo = CalendarRepository()

    repo.update_completion(
        event_id,
        body.completed,
    )

    return {
        "message": "Completion updated"
    }