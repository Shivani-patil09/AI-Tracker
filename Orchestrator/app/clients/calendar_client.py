import httpx
from app.config import settings


class CalendarClient:
    def __init__(self):
        self.base_url = settings.calendar_service_url

    async def get_events_in_range(self, start_date: str, end_date: str):
        async with httpx.AsyncClient(base_url=self.base_url) as client:
            response = await client.get(
                "/events",
                params={
                    "startDate": start_date,
                    "endDate": end_date,
                },
            )
            response.raise_for_status()
            return response.json()

    async def create_event(self, event_data: dict):
        async with httpx.AsyncClient(
            base_url=self.base_url
        ) as client:
            response = await client.post(
                "/events",
                json=event_data,
            )

            response.raise_for_status()

            return response.json()