"""F2 · Calendar import from an ICS file. Fixture: tests/fixtures/cal.ics (made up, example.com only)."""

import hashlib
from dataclasses import asdict
from datetime import UTC, date, datetime
from pathlib import Path

import pytest

from healthapp.ingest.calendar_ics import parse_ics

CAL = Path(__file__).parent / "fixtures" / "cal.ics"
ME = "me@example.com"
# Mon 7 Dec to Sun 27 Dec 2026: three weeks, both ends included
START, END = date(2026, 12, 7), date(2026, 12, 27)

META_KEYS = {"attendees", "response", "all_day", "event_id"}


@pytest.fixture(scope="module")
def events():
    return parse_ics(CAL, ME, START, END)


def _by_uid(events, uid):
    key = hashlib.sha256(uid.encode()).hexdigest()[:16]  # event_id holds a hash of the UID, not the UID
    return [e for e in events if e.meta["event_id"].startswith(key + "/")]


def test_no_titles_stored(events):
    # Nothing from SUMMARY, DESCRIPTION, LOCATION or attendee names/emails survives, anywhere.
    dumped = repr([asdict(e) for e in events])
    for secret in ["Secret", "Confidential", "roadmap", "Narnia", "Alex", "Sam", "example.com"]:
        assert secret not in dumped
    for e in events:
        assert set(e.meta) == META_KEYS


def test_meeting_fields(events):
    [e] = _by_uid(events, "secret-1@example.com")
    assert (e.type, e.source, e.unit, e.value) == ("meeting", "calendar_ics", "h", 1.0)
    assert e.ts_start == datetime(2026, 12, 10, 9, 0, tzinfo=UTC)
    assert e.ts_end == datetime(2026, 12, 10, 10, 0, tzinfo=UTC)
    assert e.meta["attendees"] == 3
    assert e.meta["response"] == "accepted"  # my email matched with case ignored
    assert e.meta["all_day"] is False


def test_declined_and_all_day(events):
    [declined] = _by_uid(events, "declined-1@example.com")
    assert declined.meta["response"] == "declined"
    assert declined.value == 0.5

    [all_day] = _by_uid(events, "allday-1@example.com")
    assert all_day.meta["all_day"] is True
    assert all_day.meta["attendees"] == 0
    assert all_day.meta["response"] == "accepted"  # my own event: I'm not in an attendee list
    # 14 Dec local midnight in Warsaw (UTC+1 in winter) is 23:00 UTC the day before
    assert all_day.ts_start == datetime(2026, 12, 13, 23, 0, tzinfo=UTC)
    assert all_day.value == 24.0


def test_recurring_expands(events):
    weekly = _by_uid(events, "weekly-1@example.com")
    # COUNT=6 from Tue 1 Dec; only 8, 15 and 22 Dec fall in the range
    assert [e.ts_start for e in weekly] == [
        datetime(2026, 12, d, 9, 0, tzinfo=UTC) for d in (8, 15, 22)  # 10:00 Warsaw = 09:00 UTC
    ]
    assert len({e.meta["event_id"] for e in weekly}) == 3  # each occurrence has its own id


def test_events_outside_the_range_are_left_out(events):
    assert _by_uid(events, "outside-1@example.com") == []
    assert len(events) == 6  # secret + declined + all-day + 3 weekly


def test_timestamps_are_utc(events):
    for e in events:
        assert e.ts_start.utcoffset().total_seconds() == 0
