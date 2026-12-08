"""Alembic runs migrations against DATABASE_URL (from .env or the environment), never a URL in a file.

Run: `uv run --env-file .env alembic upgrade head`. For the test database, run it with
DATABASE_URL set to TEST_DATABASE_URL (`make migrate` does both).
"""

from logging.config import fileConfig

from sqlalchemy import create_engine, pool

from alembic import context
from healthapp.config import database_url, sqlalchemy_url

config = context.config
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# Migrations are hand-written SQL-like operations; no ORM models to compare against.
target_metadata = None


def run_migrations_offline() -> None:
    """Print the SQL instead of running it (`alembic upgrade head --sql`)."""
    context.configure(
        url=sqlalchemy_url(database_url()),
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )
    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    engine = create_engine(sqlalchemy_url(database_url()), poolclass=pool.NullPool)
    with engine.connect() as connection:
        context.configure(connection=connection, target_metadata=target_metadata)
        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
