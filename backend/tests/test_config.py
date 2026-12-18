
import pytest

from pydantic import ValidationError

from app.core.config import Settings


def create_test_settings(**overrides) -> Settings:
    """Create isolated settings without loading the local .env file."""

    return Settings.model_validate(overrides)


def test_default_configuration():
    settings = create_test_settings()

    assert settings.app_name == "AeroMind Intelligence"
    assert settings.environment == "development"
    assert settings.api_v1_prefix == "/api/v1"


def test_testing_environment():
    settings = create_test_settings(
        environment="testing",
        debug=False,
    )

    assert settings.environment == "testing"
    assert settings.debug is False


def test_production_debug_is_rejected():
    with pytest.raises(ValidationError):
        create_test_settings(
            environment="production",
            debug=True,
        )


def test_production_wildcard_cors_is_rejected():
    with pytest.raises(ValidationError):
        create_test_settings(
            environment="production",
            debug=False,
            allowed_origins=["*"],
        )


def test_azure_configuration_requires_credentials():
    with pytest.raises(ValidationError):
        create_test_settings(
            azure_openai_enabled=True,
        )


def test_azure_configuration_with_credentials():
    settings = create_test_settings(
        azure_openai_enabled=True,
        azure_openai_endpoint="https://example.openai.azure.com/",
        azure_openai_api_key="test-secret",
        azure_openai_deployment="gpt-4.1-mini",
    )

    assert settings.azure_openai_enabled is True
    assert settings.azure_openai_deployment == "gpt-4.1-mini"
