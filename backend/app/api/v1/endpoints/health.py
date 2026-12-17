from datetime import datetime, timezone

from fastapi import APIRouter

from app.core.config import get_settings

router = APIRouter(tags=["Health"])

@router.get("/health", summary="Application health check")
async def health_check() -> dict:
    settings = get_settings()

    return {
        "status": "healthy",
        "application": settings.app_name,
        "version": settings.app_version,
        "environment": settings.environment,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }

@router.get("/health/live", summary="Liveness check")
async def liveness_check() -> dict:
    return {
        "status": "alive"
    }