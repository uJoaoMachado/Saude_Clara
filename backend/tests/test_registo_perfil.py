from conftest import auth, login

NOVO = {
    "nome": "Sofia Costa", "email": "sofia@x.pt", "password": "Segura123",
    "dataNascimento": "2008-04-10", "generoId": 1, "anoEscolaridadeId": 11,
}


# ---------- registo (B010) ----------
def test_registo_ok_e_login(client):
    r = client.post("/api/auth/register", json=NOVO)
    assert r.status_code == 201
    assert "password" not in r.get_data(as_text=True).lower().replace("palavra-passe", "")
    assert login(client, "sofia@x.pt", "Segura123").status_code == 200


def test_registo_email_duplicado_case_insensitive(client):
    assert client.post("/api/auth/register", json=NOVO).status_code == 201
    assert client.post("/api/auth/register", json={**NOVO, "email": "SOFIA@x.pt"}).status_code == 409


def test_registo_validacoes(client):
    casos = [
        {"nome": ""}, {"email": "sem-arroba"}, {"password": "curta1"}, {"password": "soletrasaqui"},
        {"dataNascimento": "10/04/2008"}, {"dataNascimento": "2999-01-01"},
        {"generoId": 99}, {"anoEscolaridadeId": "9"}, {"generoId": True},
    ]
    for c in casos:
        assert client.post("/api/auth/register", json={**NOVO, **c}).status_code == 400, c
    assert client.post("/api/auth/register", data="x", content_type="text/plain").status_code == 400


def test_registo_menores(client):
    # < 13 anos: recusado; 13-15: precisa consentimento
    assert client.post("/api/auth/register", json={**NOVO, "dataNascimento": "2018-01-01"}).status_code == 400
    m = {**NOVO, "dataNascimento": "2012-01-01", "email": "m@x.pt"}
    assert client.post("/api/auth/register", json=m).status_code == 400
    assert client.post("/api/auth/register", json={**m, "consentimentoParental": True}).status_code == 201


def test_registo_nao_da_permissoes(client):
    client.post("/api/auth/register", json=NOVO)
    h = auth(client, "sofia@x.pt", "Segura123")
    assert client.get("/api/metrics/active-users", headers=h).status_code == 403


def test_registo_pendente_quando_configurado(client):
    from config import Config
    Config.REGISTO_AUTO_ATIVO = False
    try:
        r = client.post("/api/auth/register", json=NOVO)
        assert r.get_json()["estado"] == "Pendente"
        assert login(client, "sofia@x.pt", "Segura123").status_code == 403
    finally:
        Config.REGISTO_AUTO_ATIVO = True


# ---------- perfil (B012) ----------
def test_perfil_requer_token(client):
    assert client.get("/api/perfil").status_code == 401
    assert client.put("/api/perfil", json={}).status_code == 401
    assert client.get("/api/perfil", headers={"Authorization": "Bearer lixo"}).status_code == 401


def test_perfil_get(client):
    j = client.get("/api/perfil", headers=auth(client, "ana@saudeclara.pt")).get_json()
    assert j["nome"] == "Ana Ribeiro" and j["email"] == "ana@saudeclara.pt"
    assert set(j) == {"id", "nome", "email", "dataNascimento", "generoId", "anoEscolaridadeId", "fotoUrl"}
    assert j["generoId"] == 1 and j["anoEscolaridadeId"] == 9


def test_perfil_put(client):
    h = auth(client, "ana@saudeclara.pt")
    r = client.put("/api/perfil", headers=h, json={
        "nome": "Ana R. Silva", "dataNascimento": "2010-05-14", "generoId": None,
        "anoEscolaridadeId": 10, "fotoUrl": "https://exemplo.pt/a.png",
        "email": "outro@x.pt", "id": 999})
    assert r.status_code == 200
    j = r.get_json()
    assert j["nome"] == "Ana R. Silva" and j["generoId"] is None and j["anoEscolaridadeId"] == 10
    assert j["email"] == "ana@saudeclara.pt" and j["id"] != 999  # email/id não mudam
    assert client.get("/api/perfil", headers=h).get_json()["nome"] == "Ana R. Silva"


def test_perfil_put_invalido(client):
    h = auth(client, "ana@saudeclara.pt")
    base = {"nome": "Ana", "dataNascimento": "2010-05-14"}
    for extra in ({"nome": " "}, {"dataNascimento": "x"}, {"generoId": 77},
                  {"fotoUrl": "javascript:alert(1)"}, {"anoEscolaridadeId": "7"}):
        assert client.put("/api/perfil", headers=h, json={**base, **extra}).status_code == 400, extra


def test_perfil_so_afeta_o_proprio(client):
    client.put("/api/perfil", headers=auth(client, "ana@saudeclara.pt"),
               json={"nome": "Ana Nova", "dataNascimento": "2010-05-14"})
    assert client.get("/api/perfil", headers=auth(client, "marta@saudeclara.pt")).get_json()["nome"] == "Marta Sousa"


