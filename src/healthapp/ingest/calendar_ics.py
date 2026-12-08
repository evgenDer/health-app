"""F2 · Calendar import from an ICS file, metadata only.

Each meeting becomes one Event: start, end, hours, and a meta dict built from a whitelist:
attendee count, my response, all-day flag, event id. Titles, descriptions, locations and
attendee names or emails are never read into the result, so nothing later (store, logs,
a model prompt) can leak them, and text hidden in an invite can't reach a model.
"""

import hashlib
from datetime import UTC, date, datetime, time, timedelta
from pathlib import Path
from typing import Any
from zoneinfo import ZoneInfo

import recurring_ical_events
from icalendar import Calendar

from healthapp.config import LOCAL_TZ
from healthapp.store import Event

SOURCE = "calendar_ics"


def parse_ics(
    path: Path, my_email: str, start: date, end: date, tz: str = LOCAL_TZ
) -> list[Event]:
    """Meetings from `start` to `end` (both days included, local time), recurring ones expanded."""
    local = ZoneInfo(tz)
    cal = Calendar.from_ical(path.read_bytes())
    window = (
        datetime.combine(start, time(), local),
        datetime.combine(end + timedelta(days=1), time(), local),
    )
    occurrences = recurring_ical_events.of(cal).between(*window)

    events = [_to_event(c, my_email.lower(), local) for c in occurrences]
    return sorted(events, key=lambda e: e.ts_start)


def _to_event(component: Any, my_email: str, local: ZoneInfo) -> Event:
    raw_start = component["DTSTART"].dt
    all_day = not isinstance(raw_start, datetime)
    ts_start = _utc(raw_start, local)
    ts_end = _utc(_end(component, raw_start, all_day), local)
    attendees = _attendees(component)

    return Event(
        type="meeting",
        ts_start=ts_start,
        ts_end=ts_end,
        source=SOURCE,
        value=(ts_end - ts_start).total_seconds() / 3600,
        unit="h",
        meta={
            "attendees": len(attendees),
            "response": _my_response(attendees, my_email),
            "all_day": all_day,
            "event_id": f"{_uid_hash(component['UID'])}/{ts_start.isoformat()}",
        },
    )


def _end(component: Any, raw_start: date | datetime, all_day: bool) -> date | datetime:
    if "DTEND" in component:
        return component["DTEND"].dt
    if "DURATION" in component:
        return raw_start + component["DURATION"].dt
    return raw_start + timedelta(days=1) if all_day else raw_start  # RFC 5545 defaults


def _utc(value: date | datetime, local: ZoneInfo) -> datetime:
    """All-day dates and floating times (no time zone) are local time; everything ends in UTC."""
    if not isinstance(value, datetime):
        value = datetime.combine(value, time())
    if value.tzinfo is None:
        value = value.replace(tzinfo=local)
    return value.astimezone(UTC)


def _uid_hash(uid: Any) -> str:
    """A UID often carries a domain or an email (abc123@google.com). Keep a stable hash, never the text."""
    return hashlib.sha256(str(uid).encode()).hexdigest()[:16]


def _attendees(component: Any) -> list[Any]:
    found = component.get("ATTENDEE", [])
    return found if isinstance(found, list) else [found]


def _my_response(attendees: list[Any], my_email: str) -> str:
    """My PARTSTAT, lower-case. Not in the list means it's my own event: accepted."""
    for a in attendees:
        if str(a).lower().removeprefix("mailto:") == my_email:
            return str(a.params.get("PARTSTAT", "NEEDS-ACTION")).lower()
    return "accepted"
