from datetime import datetime, timezone
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from fastapi import APIRouter, HTTPException

from app.core.config import get_settings
from app.db.session import get_engine

router = APIRouter(prefix="/health", tags=["Health"])

@router.get("", summary="Application health check")
async def health_check() -> dict:
    settings = get_settings()

    return {
        "status": "healthy",
        "application": settings.app_name,
        "version": settings.app_version,
        "environment": settings.environment,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }

@router.get("/live", summary="Liveness check")
async def liveness_check() -> dict:
    return {
        "status": "alive"
    }

@router.get("/db")
def database_health_check():
    """Check wether the application can connect to PostgreSql."""

    try:
        with get_engine().connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "healthy",
            "database": "connected",
        }

    except (SQLAlchemyError, RuntimeError):
        raise HTTPException(
            status_code=503,
            detail={
                "status": "unhealthy",
                "database": "disconnected",
            },
        )