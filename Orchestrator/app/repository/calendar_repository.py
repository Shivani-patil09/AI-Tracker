from datetime import datetime, timezone
from app.database import get_db


class CalendarRepository:

    @property
    def collection(self):
        return get_db().calendar_events
    
    def upsert_event(self, event: dict):
        self.collection.update_one(
            {
                "google_event_id": event["google_event_id"]
            },
            {
                "$set": {
                    "title": event["title"],
                    "description": event["description"],
                    "location": event["location"],
                    "start_time": event["start_time"],
                    "end_time": event["end_time"],
                    "duration_minutes": event["duration_minutes"],
                    "google_status": event["google_status"],
                    "is_recurring": event["is_recurring"],
                    "recurring_event_id": event["recurring_event_id"],
                    "google_created_at": event["google_created_at"],
                    "google_updated_at": event["google_updated_at"],
                    "last_synced_at": datetime.now(timezone.utc),
                },
                "$setOnInsert": {
                    "user_id": event["user_id"],
                    "completed": False,
                    "completed_at": None,
                },
            },
            upsert=True,
        )

    def update_completion(self, google_event_id: str, completed: bool):
        self.collection.update_one(
            {
                "google_event_id": google_event_id
            },
            {
                "$set": {
                    "completed": completed,
                    "completed_at": (
                        datetime.now(timezone.utc)
                        if completed
                        else None
                    ),
                }
            }
        )

    def get_event(self, google_event_id: str):
        return self.collection.find_one(
            {"google_event_id": google_event_id}
        )