from asyncio import events

from googleapiclient.discovery import build
from datetime import datetime, timezone
from app.auth import get_credentials
from app.models import EventUpdate
from fastapi import HTTPException
from googleapiclient.errors import HttpError
from zoneinfo import ZoneInfo

class CalendarService:

    def __init__(self):
        creds = get_credentials()
        self.service = build("calendar", "v3", credentials=creds)

    def create_event(self, event_data):
        event = {
            "summary": event_data.summary,
            "description": event_data.description,
            "location": event_data.location,
            "start": {
                "dateTime": event_data.start.isoformat(),
                "timeZone": "Asia/Kolkata",
            },
            "end": {
                "dateTime": event_data.end.isoformat(),
                "timeZone": "Asia/Kolkata",
            },
        }

        return (
            self.service.events()
            .insert(calendarId="primary", body=event)
            .execute()
        )

    def list_events(
        self,
        start_date: str | None = None,
        end_date: str | None = None,
        max_results: int = 50,
    ):

        today = datetime.now(ZoneInfo("Asia/Kolkata")).strftime("%Y-%m-%d")
        time_min = f"{today}T00:00:00+05:30"

        time_max = None

        if end_date:
            time_max = f"{end_date}T23:59:59+05:30"

        events_result = (
            self.service.events()
            .list(
                calendarId="primary",
                timeMin=time_min,
                timeMax=time_max,
                maxResults=max_results,
                singleEvents=True,
                orderBy="startTime",
            )
            .execute()
        )

        events = events_result.get("items", [])

        return events

    def get_event(self, event_id: str):
        return (
            self.service.events()
            .get(
                calendarId="primary",
                eventId=event_id,
            )
            .execute()
        )

    def update_event(self, event_id: str, updated_event: EventUpdate):
        try:
            event = (
                self.service.events()
                .get(
                    calendarId="primary",
                    eventId=event_id,
                )
                .execute()
            )

            if updated_event.summary is not None:
                event["summary"] = updated_event.summary

            if updated_event.description is not None:
                event["description"] = updated_event.description

            if updated_event.location is not None:
                event["location"] = updated_event.location

            if updated_event.start is not None:
                event["start"] = {
                    "dateTime": updated_event.start.isoformat(),
                    "timeZone": "Asia/Kolkata",
                }

            if updated_event.end is not None:
                event["end"] = {
                    "dateTime": updated_event.end.isoformat(),
                    "timeZone": "Asia/Kolkata",
                }

            return (
                self.service.events()
                .update(
                    calendarId="primary",
                    eventId=event_id,
                    body=event,
                )
                .execute()
            )

        except HttpError as e:
            if e.resp.status == 404:
                raise HTTPException(status_code=404, detail="Event not found")
            raise

    def delete_event(self, event_id: str):
        try:
            (
                self.service.events()
                .delete(
                    calendarId="primary",
                    eventId=event_id,
                )
                .execute()
            )

            return {
                "message": "Event deleted successfully"
            }

        except HttpError as e:
            if e.resp.status == 404:
                raise HTTPException(status_code=404, detail="Event not found")
            raise

    def _map_google_event(self, event: dict):
        """
        Convert a Google Calendar event into the format expected
        by the frontend.
        """

        start = event["start"].get("dateTime") or event["start"].get("date")
        end = event["end"].get("dateTime") or event["end"].get("date")

        # Handle all-day events
        if "T" in start:
            start_dt = datetime.fromisoformat(start.replace("Z", "+00:00"))
            end_dt = datetime.fromisoformat(end.replace("Z", "+00:00"))

            date = start_dt.strftime("%Y-%m-%d")
            start_time = start_dt.strftime("%H:%M")
            end_time = end_dt.strftime("%H:%M")
        else:
            date = start
            start_time = "00:00"
            end_time = "23:59"

        return {
            "id": event["id"],
            "title": event.get("summary", ""),
            "date": date,
            "startTime": start_time,
            "endTime": end_time,
            "location": event.get("location"),
        }