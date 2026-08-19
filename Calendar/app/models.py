from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class EventCreate(BaseModel):
    summary: str
    start: datetime
    end: datetime

    description: Optional[str] = None
    location: Optional[str] = None


class EventUpdate(BaseModel):
    summary: Optional[str] = None
    description: Optional[str] = None
    location: Optional[str] = None

    start: Optional[datetime] = None
    end: Optional[datetime] = None