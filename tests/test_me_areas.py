from typing import Any

from fastapi.testclient import TestClient

from healthapp.api.app import app, settings_store
from healthapp.config import AREA_KEYS


class MemoryStore:
    def __init__(self) -> None:
        self.data: dict[str, Any] = {}

    def get(self, key: str) -> Any | None:
        return self.data.get(key)

    def put(self, key: str, value: Any) -> None:
        self.data[key] = value


def _client() -> tuple[TestClient, MemoryStore]:
    store = MemoryStore()
    app.dependency_overrides[settings_store] = lambda: store
    return TestClient(app), store


def test_nothing_saved_yet_is_an_empty_list():
    client, _ = _client()
    r = client.get("/me/areas")
    assert r.status_code == 200
    assert r.json() == {"areas": []}


def test_saved_areas_come_back():
    client, store = _client()
    assert client.put("/me/areas", json={"areas": ["sleep", "work"]}).status_code == 200
    assert store.data["areas"] == ["sleep", "work"]
    assert client.get("/me/areas").json() == {"areas": ["sleep", "work"]}


def test_unknown_area_is_rejected_and_nothing_saved():
    client, store = _client()
    r = client.put("/me/areas", json={"areas": ["sleep", "lottery"]})
    assert r.status_code == 422
    assert "lottery" in r.text
    assert store.data == {}


def test_repeats_are_dropped_and_order_kept():
    client, _ = _client()
    r = client.put("/me/areas", json={"areas": ["work", "sleep", "work"]})
    assert r.json() == {"areas": ["work", "sleep"]}


def test_area_keys_match_the_app():
    # The mobile app has the same list (mobile/src/onboarding/content.ts); a test there pins it too.
    assert len(AREA_KEYS) == len(set(AREA_KEYS)) == 13


def test_web_app_origin_is_allowed():
    client, _ = _client()
    r = client.options(
        "/me/areas",
        headers={"Origin": "http://localhost:8081", "Access-Control-Request-Method": "PUT"},
    )
    assert r.headers["access-control-allow-origin"] == "http://localhost:8081"
