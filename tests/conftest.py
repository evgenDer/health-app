import pytest

from healthapp.api.app import app


@pytest.fixture(autouse=True)
def _clear_dependency_overrides():
    """Each test sets its own fakes; none leak into the next test."""
    yield
    app.dependency_overrides.clear()
