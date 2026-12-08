"""The API the Expo app calls: health check and my settings. Endpoints come with their features."""

from collections.abc import Callable
from typing import Annotated

import psycopg
from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, field_validator

from healthapp.config import AREA_KEYS, database_url
from healthapp.settings_store import PgSettingsStore, SettingsStore

app = FastAPI(title="health-app")

# The Expo web app runs on another port, so the browser needs CORS. Local origins only;
# the phone app (Expo Go) is not a browser and doesn't need it.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8081", "http://127.0.0.1:8081"],
    allow_methods=["GET", "PUT"],
    allow_headers=["Content-Type"],
)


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


# --- F35 · Me: what I want help with -------------------------------------------------------

AREAS_KEY = "areas"


def settings_store() -> SettingsStore:
    """A dependency, so tests swap in an in-memory store."""
    return PgSettingsStore(database_url())


class Areas(BaseModel):
    areas: list[str]

    @field_validator("areas")
    @classmethod
    def known_and_unique(cls, areas: list[str]) -> list[str]:
        unknown = sorted(set(areas) - set(AREA_KEYS))
        if unknown:
            raise ValueError(f"unknown areas: {', '.join(unknown)}")
        return list(dict.fromkeys(areas))  # drop repeats, keep my order


Store = Annotated[SettingsStore, Depends(settings_store)]


@app.get("/me/areas")
def get_areas(store: Store) -> Areas:
    return Areas(areas=store.get(AREAS_KEY) or [])


@app.put("/me/areas")
def put_areas(body: Areas, store: Store) -> Areas:
    store.put(AREAS_KEY, body.areas)
    return body
