import os
import sys

os.environ["DB_PATH"] = ":memory:"
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

import pytest

from app import app
from db import init_db


@pytest.fixture()
def client():
    init_db(force=True)
    return app.test_client()


def login(client, email, password="Saude123!"):
    r = client.post("/api/auth/login", json={"email": email, "password": password})
    return r


def auth(client, email, password="Saude123!"):
    token = login(client, email, password).get_json()["token"]
    return {"Authorization": f"Bearer {token}"}
