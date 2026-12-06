"""The API the Expo app calls. For now only a health check; endpoints come with their features."""

from collections.abc import Callable
from typing import Annotated

import psycopg
from fastapi import Depends, FastAPI

from healthapp.config import database_url

app = FastAPI(title="health-app")


def db_ping() -> Callable[[], bool]:
    """Returns a function that says whether Postgres answers. A dependency, so tests can swap it."""

    def ping() -> bool:
        try:
            with psycopg.connect(database_url(), connect_timeout=2) as conn:
                conn.execute("SELECT 1")
            return True
        except (psycopg.Error, RuntimeError):
            return False

    return ping


@app.get("/health")
@app.get("/healthz")
def healthz(ping: Annotated[Callable[[], bool], Depends(db_ping)]) -> dict[str, str]:
    return {"status": "ok", "db": "ok" if ping() else "unreachable"}
