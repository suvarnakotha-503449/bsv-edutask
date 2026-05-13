import pytest
import pymongo
from unittest.mock import patch
from src.util.dao import DAO

# Mock schema made to isolate test from the local file-system
MOCK_VALIDATOR = {
    "$jsonSchema": {
        "bsonType": "object",
        "required": ["firstName", "lastName", "email"],
        "properties": {
            "firstName":{ "bsonType": "string" },
            "lastName": { "bsonType": "string" },
            "email":    { "bsonType": "string" }
        }
    }
}

@pytest.fixture
def sut():
    # Mock the 'getValidator' function inside dao.py. 
    with patch("src.util.dao.getValidator") as mock_getValidator:
        mock_getValidator.return_value = MOCK_VALIDATOR
        dao = DAO(collection_name="test_integration_collection")
        dao.collection.delete_many({}) 
        
        yield dao
        dao.collection.delete_many({})

def test_create_valid_doc(sut):
    valid_data = {
        "firstName": "Ruthik",
        "lastName": "Garapati",
        "email": "ruthik@student.bth.se"
    }
    result = sut.create(valid_data)
    assert result is not None
    assert '_id' in result

def test_create_missing_req_field(sut):
    # Missing 'lastName' and 'email'
    invalid_data = {
        "firstName": "Suvarna"
    }
    with pytest.raises(pymongo.errors.WriteError):
        sut.create(invalid_data)

def test_create_invalid_data(sut):
    # 'email' is provided as an integer, but the mock schema requires a string
    invalid_data = {
        "firstName": "Test",
        "lastName": "User",
        "email": 12345 
    }
    with pytest.raises(pymongo.errors.WriteError):
        sut.create(invalid_data)

