import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_create_teacher():
    teacher_data = {
        "user_id": "test_user",
        "employee_id": "EMP001",
        "specialization": ["Mathematics"],
        "experience_years": 5,
        "phone": "+1234567890",
        "address": "123 Test St",
        "salary": 50000,
        "coaching_center_id": "center1",
        "qualification": "MSc Mathematics"
    }
    
    # This would need proper auth token in real test
    response = client.post("/api/teachers/", json=teacher_data)
    # Assert based on your auth requirements

def test_get_teachers():
    response = client.get("/api/teachers/")
    # Assert based on your auth requirements

def test_teacher_validation():
    invalid_data = {
        "user_id": "test_user",
        "employee_id": "EMP001",
        "specialization": ["Mathematics"],
        "experience_years": -1,  # Invalid
        "phone": "invalid",      # Invalid
        "address": "123 Test St",
        "salary": -1000,         # Invalid
        "coaching_center_id": "center1",
        "qualification": "MSc Mathematics"
    }
    
    response = client.post("/api/teachers/", json=invalid_data)
    assert response.status_code == 422