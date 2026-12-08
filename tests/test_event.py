from datetime import UTC, datetime
from zoneinfo import ZoneInfo

import pytest

from healthapp.store import Event


def _event(**kw) -> Event:
    args = {
        "type": "sleep",
        "ts_start": datetime(2026, 12, 1, 22, 0, tzinfo=UTC),
        "ts_end": None,
        "source": "watch",
        "value": None,
        "unit": None,
    }
    return Event(**(args | kw))


def test_rejects_naive_datetime():
    with pytest.raises(ValueError, match="ts_start"):
        _event(ts_start=datetime(2026, 12, 1, 22, 0))
    with pytest.raises(ValueError, match="ts_end"):
        _event(ts_end=datetime(2026, 12, 2, 6, 0))


def test_rejects_non_utc():
    # Aware but in Warsaw time: converting to UTC is the parser's job, not the dataclass's.
    with pytest.raises(ValueError, match="UTC"):
        _event(ts_start=datetime(2026, 12, 1, 23, 0, tzinfo=ZoneInfo("Europe/Warsaw")))


def test_meta_not_shared():
    a, b = _event(), _event()
    a.meta["x"] = 1  # frozen stops reassigning fields, not changing the dict inside one
    assert b.meta == {}


def test_defaults():
    e = _event()
    assert (e.confidence, e.confirmed, e.meta) == (1.0, False, {})
