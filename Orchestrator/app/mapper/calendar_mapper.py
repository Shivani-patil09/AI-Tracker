from datetime import datetime

def google_event_to_calendar_event(
    event: dict,
    mongo_doc: dict | None = None,
):

    start = event["start"].get("dateTime") or event["start"].get("date")
    end = event["end"].get("dateTime") or event["end"].get("date")

    start_dt = datetime.fromisoformat(start.replace("Z", "+00:00"))
    end_dt = datetime.fromisoformat(end.replace("Z", "+00:00"))

    return {
        "id": event["id"],
        "title": event.get("summary", ""),
        "date": start_dt.strftime("%Y-%m-%d"),
        "startTime": start_dt.strftime("%H:%M"),
        "endTime": end_dt.strftime("%H:%M"),
        "location": event.get("location"),
        "completed": (
            mongo_doc.get("completed", False)
            if mongo_doc
            else False
        ),
    }


def google_event_to_mongo_document(event: dict) -> dict:
    start = event["start"].get("dateTime") or event["start"].get("date")
    end = event["end"].get("dateTime") or event["end"].get("date")

    start_dt = datetime.fromisoformat(start.replace("Z", "+00:00"))
    end_dt = datetime.fromisoformat(end.replace("Z", "+00:00"))

    duration = int((end_dt - start_dt).total_seconds() / 60)

    return {
        "google_event_id": event["id"],
        "user_id": "shivanipatil595@gmail.com",   # temporary
        "title": event.get("summary", ""),
        "description": event.get("description"),
        "location": event.get("location"),
        "start_time": start_dt,
        "end_time": end_dt,
        "duration_minutes": duration,
        "google_status": event.get("status"),
        "is_recurring": "recurringEventId" in event,
        "recurring_event_id": event.get("recurringEventId"),
        "google_created_at": event.get("created"),
        "google_updated_at": event.get("updated"),
    }