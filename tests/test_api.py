from fastapi.testclient import TestClient

from healthapp.api.app import app, db_ping


def _client(db_up: bool) -> TestClient:
    app.dependency_overrides[db_ping] = lambda: (lambda: db_up)
    return TestClient(app)


def test_healthz_reports_db_ok():
    r = _client(db_up=True).get("/healthz")
    assert r.status_code == 200
    assert r.json() == {"status": "ok", "db": "ok"}


def test_healthz_still_answers_when_db_is_down():
    r = _client(db_up=False).get("/healthz")
    assert r.status_code == 200
    assert r.json()["db"] == "unreachable"


def test_health_is_the_same_check_as_healthz():
    client = _client(db_up=True)
    assert client.get("/health").json() == client.get("/healthz").json()
