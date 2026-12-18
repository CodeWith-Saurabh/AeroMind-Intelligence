from collections.abc import Generator
from functools import lru_cache
from sqlalchemy import Engine, create_engine
from sqlalchemy.orm import Session, sessionmaker
from app.core.config import get_settings

@lru_cache
def get_engine() -> Engine:
    """Create and cache the SQLAlchemy database engine."""

    settings = get_settings()

    if settings.database_url is None:
        raise RuntimeError(
            "DATABASE_URL is not configured. "
            "Add it to the project-root .env file."
        )

    return create_engine(
        settings.database_url.get_secret_value(),
        pool_pre_ping=True,
        pool_size=5,
        max_overflow=10,
        echo=settings.debug,
    )

@lru_cache
def get_session_factory() -> sessionmaker[Session]:
    """Create and cache the database session factory."""

    return sessionmaker(
        bind=get_engine(),
        class_=Session,
        autoflush=False,
        autocommit=False,
        expire_on_commit=False,
    )

def get_db() -> Generator[Session, None, None]:
    """Provide a database session and always close it"""

    db = get_session_factory()()

    try:
        yield db

    finally:
        db.close()