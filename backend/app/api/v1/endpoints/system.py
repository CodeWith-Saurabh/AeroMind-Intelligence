from fastapi import APIRouter

from app.core.config import get_settings
from app.schemas.system import SystemInfoResponse

router = APIRouter(prefix="/system", tags=["System"])


@router.get("/info", response_model=SystemInfoResponse)
def get_system_info() -> SystemInfoResponse:
    settings = get_settings()
    return SystemInfoResponse(
        application=settings.app_name,
        version=settings.app_version,
        environment=settings.environment,
        status="operational",
        api_version="v1"
    )