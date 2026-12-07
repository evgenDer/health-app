# API image. Dev: compose mounts src/ and runs uvicorn --reload. Prod hardening (multi-stage, tests) is D2.
FROM python:3.12-slim

# uv, copied from its official image, installs exactly what uv.lock pins
COPY --from=ghcr.io/astral-sh/uv:latest /uv /usr/local/bin/uv

WORKDIR /app
ENV UV_PROJECT_ENVIRONMENT=/opt/venv \
    PATH="/opt/venv/bin:$PATH" \
    PYTHONUNBUFFERED=1

# Dependencies first: this layer stays cached until pyproject.toml or uv.lock change
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev --no-install-project

# Then the code
COPY src ./src
RUN uv sync --frozen --no-dev

# Never run as root inside the container
RUN useradd --create-home app
USER app

EXPOSE 8000
CMD ["uvicorn", "healthapp.api.app:app", "--host", "0.0.0.0", "--port", "8000"]
