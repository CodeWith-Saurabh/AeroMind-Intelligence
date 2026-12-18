from pydantic import BaseModel


class SystemInfoResponse(BaseModel):
    application: str 
    version: str
    environment: str
    status: str 
    api_version: str