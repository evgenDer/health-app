"""Against the real test database (health_test). Skipped when TEST_DATABASE_URL isn't set:
run `make test` or `uv run --env-file .env pytest`, after `make migrate`."""

import os

import psycopg
import pytest

from healthapp.settings_store import PgSettingsStore

TEST_URL = os.environ.get("TEST_DATABASE_URL")
pytestmark = pytest.mark.skipif(not TEST_URL, reason="TEST_DATABASE_URL not set")

KEY = "test_areas"


@pytest.fixture
def store():
    yield PgSettingsStore(TEST_URL)
    with psycopg.connect(TEST_URL) as conn:
        conn.execute("DELETE FROM settings WHERE key = %s", [KEY])


def test_missing_key_is_none(store):
    assert store.get(KEY) is None


def test_put_then_get_and_overwrite(store):
    store.put(KEY, ["sleep", "work"])
    assert store.get(KEY) == ["sleep", "work"]
    store.put(KEY, [])
    assert store.get(KEY) == []
