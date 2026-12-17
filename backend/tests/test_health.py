from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_root_endpoint():
    response = client.get("/")

    assert response.status_code == 200

    data = response.json()

    assert data["application"] == "AeroMind Intelligence"
    assert data["status"] == "running"


def test_health_endpoint():
    response = client.get("/api/v1/health")

    assert response.status_code == 200

    data = response.json()

    assert data["status"] == "healthy"
    assert data["application"] == "AeroMind Intelligence"


def test_liveness_endpoint():
    response = client.get("/api/v1/health/live")

    assert response.status_code == 200
    assert response.json()["status"] == "alive"


def test_request_id_header():
    response = client.get(
        "/",
        headers={"X-Request-ID": "aeromind-test-123"},
    )

    assert response.status_code == 200

    assert (
        response.headers["X-Request-ID"]
        == "aeromind-test-123"
    )


def test_generated_request_id():
    response = client.get("/")

    assert response.status_code == 200
    assert response.headers.get("X-Request-ID")