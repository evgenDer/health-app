"""The event log: one Event per thing that happened (a night of sleep, a meeting, a check-in).

Only the Event type for now. EventStore (Postgres table `events`, Day 1) comes on its own branch
and stores these unchanged.
"""

from dataclasses import dataclass, field
from datetime import datetime, timedelta
from typing import Any


@dataclass(frozen=True)
class Event:
    type: str
    ts_start: datetime
    ts_end: datetime | None
    source: str
    value: float | None
    unit: str | None
    confidence: float = 1.0
    confirmed: bool = False
    meta: dict[str, Any] = field(default_factory=dict)  # a new dict per Event, never shared

    def __post_init__(self) -> None:
        # Timestamps are UTC everywhere (CLAUDE.md). Fail here, at creation, not in a daily total later.
        for name in ("ts_start", "ts_end"):
            ts = getattr(self, name)
            if ts is None and name == "ts_end":
                continue
            offset = ts.utcoffset()
            if offset is None:
                raise ValueError(f"{name} must be timezone-aware UTC, got naive {ts!r}")
            if offset != timedelta(0):
                raise ValueError(f"{name} must be UTC, got offset {offset}")
