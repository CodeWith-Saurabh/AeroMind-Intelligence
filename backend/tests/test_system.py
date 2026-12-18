from fastapi.testclient import TestClient

from app.main import app


def test_system_info_endpoint():
    with TestClient(app) as client:
        response = client.get("/api/v1/system/info")

    assert response.status_code == 200

    data = response.json()

    assert data["application"] == "AeroMind Intelligence"
    assert data["version"] == "0.1.0"
    assert data["environment"] in {
        "development",
        "testing",
        "staging",
        "production",
    }
    assert data["status"] == "operational"
    assert data["api_version"] == "v1"