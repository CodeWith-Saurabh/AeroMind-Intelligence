from functools import lru_cache
from typing import Literal
from pathlib import Path
from pydantic import Field, SecretStr, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

# config.py -> core -> app -> backend -> project root
PROJECT_ROOT = Path(__file__).resolve().parents[3]
ENV_FILE = PROJECT_ROOT / ".env"

Environment = Literal[
    "development",
    "testing",
    "staging",
    "production",
]

LogLevel = Literal[
    "DEBUG",
    "INFO",
    "WARNING",
    "ERROR",
    "CRITICAL",
]


class Settings(BaseSettings):
    """Centralized AeroMind application settings."""

    # Application
    app_name: str = "AeroMind Intelligence"
    app_version: str = "0.1.0"
    app_description: str = "An Intelligent way to manage your Airline"
    environment: Environment = "development"
    debug: bool = True

    # API
    api_v1_prefix: str = "/api/v1"

    allowed_origins: list[str] = Field(
        default_factory=lambda: [
            "http://localhost:5173",
            "http://127.0.0.1:5173",
        ]
    )

    # Logging
    log_level: LogLevel = "INFO"

    # PostgreSQL
    database_url: SecretStr | None = None

    # Redis
    redis_url: SecretStr | None = None

    # Azure OpenAI
    azure_openai_enabled: bool = False
    azure_openai_endpoint: str | None = None
    azure_openai_api_key: SecretStr | None = None
    azure_openai_deployment: str | None = None
    azure_openai_api_version: str = "2024-10-21"

    model_config = SettingsConfigDict(
        env_file=ENV_FILE,
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
        validate_default=True,
    )

    @model_validator(mode="after")
    def validate_environment_configuration(self):
        """Validate environment-specific security requirements."""

        if self.environment == "production":
            if self.debug:
                raise ValueError(
                    "Debug mode must be disabled in production."
                )

            if "*" in self.allowed_origins:
                raise ValueError(
                    "Wildcard CORS origins are not allowed in production."
                )

        if self.azure_openai_enabled:
            required_fields = {
                "azure_openai_endpoint": self.azure_openai_endpoint,
                "azure_openai_api_key": self.azure_openai_api_key,
                "azure_openai_deployment": self.azure_openai_deployment,
            }

            missing_fields = [
                name
                for name, value in required_fields.items()
                if not value or (
                    isinstance(value, SecretStr)
                    and not value.get_secret_value()
                )
            ]

            if missing_fields:
                raise ValueError(
                    "Azure OpenAI is enabled, but these settings "
                    f"are missing: {', '.join(missing_fields)}"
                )

        return self


@lru_cache
def get_settings() -> Settings:
    """Return a cached settings instance."""

    return Settings()