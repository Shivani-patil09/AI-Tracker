from fastapi import FastAPI
from googleapiclient.discovery import build
from app.auth import get_credentials
from app.calendar_service import CalendarService
from app.models import EventCreate
from fastapi import Depends
from app.models import EventUpdate

def get_calendar_service():
    return CalendarService()

app = FastAPI(
    title="Google Calendar Service"
)

@app.get("/")
def root():
    return {
        "message": "Google Calendar API is running!"
    }

@app.get("/login")
def login():
    creds = get_credentials()

    service = build("calendar", "v3", credentials=creds)

    calendars = service.calendarList().list().execute()

    return calendars

@app.post("/events")
def create_event(
    event: EventCreate,
    service: CalendarService = Depends(get_calendar_service),
):
    return service.create_event(event)

@app.get("/events")
def get_events(
    startDate: str | None = None,
    endDate: str | None = None,
    max_results: int = 50,
    service: CalendarService = Depends(get_calendar_service),
):
    return service.list_events(
        start_date=startDate,
        end_date=endDate,
        max_results=max_results,
    )

@app.get("/events/{event_id}")
def get_event(
    event_id: str,
    service: CalendarService = Depends(get_calendar_service),
):
    return service.get_event(event_id)

@app.put("/events/{event_id}")
def update_event(
    event_id: str,
    event: EventUpdate,
    service: CalendarService = Depends(get_calendar_service),
):
    return service.update_event(event_id, event)

@app.delete("/events/{event_id}")
def delete_event(
    event_id: str,
    service: CalendarService = Depends(get_calendar_service),
):
    return service.delete_event(event_id)

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }