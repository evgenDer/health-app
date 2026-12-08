"""App preferences in Postgres (table `settings`, migration 0001). Never health values."""

from typing import Any, Protocol

import psycopg
from psycopg.types.json import Jsonb


class SettingsStore(Protocol):
    def get(self, key: str) -> Any | None: ...
    def put(self, key: str, value: Any) -> None: ...


class PgSettingsStore:
    """One row per key, the value as JSON. Bound parameters only, never f-strings in SQL."""

    def __init__(self, conninfo: str):
        self.conninfo = conninfo

    def get(self, key: str) -> Any | None:
        with psycopg.connect(self.conninfo) as conn:
            row = conn.execute("SELECT value FROM settings WHERE key = %s", [key]).fetchone()
        return row[0] if row else None

    def put(self, key: str, value: Any) -> None:
        with psycopg.connect(self.conninfo) as conn:
            conn.execute(
                """
                INSERT INTO settings (key, value) VALUES (%s, %s)
                ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()
                """,
                [key, Jsonb(value)],
            )
