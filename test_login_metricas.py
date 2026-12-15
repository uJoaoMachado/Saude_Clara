from conftest import auth, login


# ---------- login ----------
def test_login_ok_formato_frontend(client):
    r = login(client, "ana@saudeclara.pt")
    assert r.status_code == 200
    j = r.get_json()
    assert j["token"] and j["utilizador"] == {
        "id": j["utilizador"]["id"], "nome": "Ana Ribeiro",
        "email": "ana@saudeclara.pt", "perfil": "registado"}


def test_login_perfis(client):
    assert login(client, "admin@saudeclara.pt", "Admin123!").get_json()["utilizador"]["perfil"] == "administrador"
    assert login(client, "manager@saudeclara.pt", "Manager123!").get_json()["utilizador"]["perfil"] == "manager"


def test_login_erros(client):
    assert login(client, "ana@saudeclara.pt", "errada").status_code == 401
    assert login(client, "nao@existe.pt").status_code == 401
    assert client.post("/api/auth/login", json={}).status_code == 400
    assert client.post("/api/auth/login", json={"email": 1, "password": 2}).status_code == 400
    for e in ("rui", "ines", "bruno"):  # Pendente, Inativo, Bloqueado
        r = login(client, f"{e}@saudeclara.pt")
        assert r.status_code == 403 and "erro" in r.get_json()


# ---------- métricas (B013-B015) ----------
def test_metricas_manager(client):
    h = auth(client, "manager@saudeclara.pt", "Manager123!")
    assert client.get("/api/metrics/active-users", headers=h).get_json() == {
        "registered_users": 8, "active_users": 5}
    assert client.get("/api/metrics/resources-enrollments", headers=h).get_json() == {
        "active_resources": 3, "total_enrollments": 5}


def test_metricas_so_manager_admin(client):
    h = auth(client, "ana@saudeclara.pt")
    assert client.get("/api/metrics/active-users", headers=h).status_code == 403
    assert client.get("/api/metrics/resources-enrollments", headers=h).status_code == 403
    assert client.get("/api/metrics/active-users").status_code == 401


def test_concluidos(client):
    ana = auth(client, "ana@saudeclara.pt")
    uid = client.get("/api/perfil", headers=ana).get_json()["id"]
    r = client.get(f"/api/metrics/users/{uid}/completed-resources", headers=ana)
    assert r.status_code == 200 and r.get_json()["completed_resources"] == 1
    marta = auth(client, "marta@saudeclara.pt")
    assert client.get(f"/api/metrics/users/{uid}/completed-resources", headers=marta).status_code == 403
    adm = auth(client, "admin@saudeclara.pt", "Admin123!")
    assert client.get(f"/api/metrics/users/{uid}/completed-resources", headers=adm).status_code == 200
    assert client.get("/api/metrics/users/9999/completed-resources", headers=adm).status_code == 404


def test_erros_em_json(client):
    r = client.get("/api/nao-existe")
    assert r.status_code == 404 and "erro" in r.get_json()
    assert client.get("/api/health").get_json() == {"status": "ok", "sprint": "B"}
