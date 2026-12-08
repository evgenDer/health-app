"""Project-wide settings: models, paths, time zone, database."""

import os
from pathlib import Path

AGENT_MODEL = "claude-sonnet-5-5"
CHEAP_MODEL = "claude-haiku-5-5"

LOCAL_TZ = "Europe/Warsaw"

ROOT = Path(__file__).resolve().parents[2]
DATA_DIR = ROOT / "data"  # real data lives here; ignored by git


def database_url() -> str:
    """Postgres connection string from the environment (.env locally, compose in Docker)."""
    url = os.environ.get("DATABASE_URL")
    if not url:
        raise RuntimeError("DATABASE_URL is not set; copy .env.example to .env")
    return url


def sqlalchemy_url(url: str) -> str:
    """SQLAlchemy needs the driver in the URL: postgresql:// -> postgresql+psycopg:// (psycopg 3)."""
    if url.startswith("postgresql://"):
        return "postgresql+psycopg://" + url.removeprefix("postgresql://")
    return url


# Areas I can ask the app to help with. Same keys as AREAS in mobile/src/onboarding/content.ts;
# later they map to factors in config/factors.yaml (F29).
AREA_KEYS = (
    "sleep",
    "food",
    "training",
    "cycle",
    "supplements",
    "stress",
    "caffeine",
    "alcohol",
    "weather",
    "work",
    "social",
    "illness",
    "test_results",
)
