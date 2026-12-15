# Saúde-Clara — Documentação da API (Sprint B, US_B022)

API REST em **Flask**. Respostas sempre em JSON; erros no formato `{ "erro": "mensagem" }`.

- **URL base (desenvolvimento):** `http://localhost:5000`
- **Autenticação:** JWT `HS256` em `Authorization: Bearer <token>` (validade: 8 horas)
- **Base de dados:** SQLite simples (ficheiro `saude_clara.db`), criada e preenchida com dados de exemplo no primeiro arranque. Não é preciso instalar MySQL. O modelo completo (30 tabelas) está no Modelo Relacional da Sprint A; aqui só existem as tabelas usadas nesta Sprint (`database/schema.sql`).

## 1. Como executar

```bash
python -m venv .venv
.venv\Scripts\activate          # Windows  (Linux/Mac: source .venv/bin/activate)
pip install -r requirements.txt
copy .env.example .env          # opcional (Linux/Mac: cp)
python app.py                   # http://localhost:5000
python -m pytest                # testes (18)  [da raiz do repositório: python -m pytest backend/tests]
```

| Variável (`.env`) | Descrição | Por omissão |
|---|---|---|
| `FLASK_SECRET_KEY`, `JWT_SECRET_KEY` | Chaves secretas. Se vazias, geram-se aleatórias ao arrancar (os tokens deixam de valer ao reiniciar) | aleatória |
| `DB_PATH` | Ficheiro SQLite | `saude_clara.db` |
| `REGISTO_AUTO_ATIVO` | `true`: contas novas ficam `Ativo`; `false`: ficam `Pendente` | `true` |
| `FLASK_DEBUG` | Modo debug (só em desenvolvimento) | `false` |
| `CORS_ORIGINS` | Origens do frontend, separadas por vírgulas | `http://localhost:3000,http://localhost:5173` |

Para repor os dados de exemplo, apagar `saude_clara.db` e arrancar de novo.

## 2. Estrutura

| Ficheiro | Função |
|---|---|
| `app.py` | Aplicação Flask, CORS, *blueprints*, `/api/health`, tratamento de erros em JSON |
| `config.py` | Configuração (variáveis de ambiente) |
| `db.py` | Acesso SQLite: `init_db`, `fetch_one`, `fetch_all`, `execute` (queries parametrizadas) |
| `auth.py` | Token JWT, `require_token`, `require_manager`, perfis do utilizador |
| `validation.py` | Validações partilhadas (nome, email, palavra-passe, data, género, ano) |
| `routes/auth_routes.py` | Login (US_B011) |
| `routes/register_routes.py` | Registo (US_B010) |
| `routes/profile_routes.py` | Perfil (US_B012) |
| `routes/metrics_routes.py` | Métricas (US_B013, B014, B015) |
| `database/schema.sql` | Esquema da BD (US_B009) |
| `database/seed.py` | Dados de exemplo (US_B016) |
| `tests/` | Testes automáticos (`test_login_metricas.py`, `test_registo_perfil.py`) |

## 3. Dados de exemplo (US_B016)

| Email | Palavra-passe | Perfil | Estado |
|---|---|---|---|
| `admin@saudeclara.pt` | `Admin123!` | Administrador | Ativo |
| `manager@saudeclara.pt` | `Manager123!` | Manager | Ativo |
| `ana@`, `marta@`, `tiago@saudeclara.pt` | `Saude123!` | Utilizador Registado | Ativo |
| `rui@saudeclara.pt` | `Saude123!` | Utilizador Registado | Pendente |
| `ines@saudeclara.pt` | `Saude123!` | Utilizador Registado | Inativo |
| `bruno@saudeclara.pt` | `Saude123!` | Utilizador Registado | Bloqueado |

Também há 5 recursos (3 ativos), 5 inscrições (3 concluídas), 2 questionários (inicial e final) com respostas da Ana e da Marta. **Estas palavras-passe são só para demonstração/testes.**

## 4. Autenticação

### `POST /api/auth/login` — US_B011

```json
{ "email": "ana@saudeclara.pt", "password": "Saude123!" }
```

**200**

```json
{
  "message": "Login realizado com sucesso.",
  "token": "<jwt>",
  "token_type": "Bearer",
  "utilizador": { "id": 3, "nome": "Ana Ribeiro", "email": "ana@saudeclara.pt", "perfil": "registado" }
}
```

`perfil`: `registado`, `manager` ou `administrador`.

| Código | Quando |
|---|---|
| 400 | `email` ou `password` em falta |
| 401 | Credenciais inválidas |
| 403 | Conta não ativa (`Pendente`, `Inativo`, `Bloqueado`) |

### `POST /api/auth/register` — US_B010

```json
{
  "nome": "Sofia Costa",
  "email": "sofia@exemplo.pt",
  "password": "Segura123",
  "dataNascimento": "2008-04-10",
  "generoId": 1,
  "anoEscolaridadeId": 11,
  "consentimentoParental": false
}
```

Regras: nome 2–100 caracteres; email válido e único (sem distinguir maiúsculas); palavra-passe com 8+ caracteres, letras e números; `dataNascimento` em `AAAA-MM-DD`; `generoId` (1–4) e `anoEscolaridadeId` (7–12) opcionais. Idade mínima **13 anos**; entre 13 e 15 anos é obrigatório `consentimentoParental: true`. A palavra-passe é guardada só como *hash* (Werkzeug).

**201** — `{ "message": "...", "utilizador": { "id", "nome", "email", "perfil": "registado" }, "estado": "Ativo" }`

| Código | Quando |
|---|---|
| 400 | Dados inválidos, menor de 13 anos, ou sem consentimento quando exigido |
| 409 | Já existe conta com este email |

## 5. Perfil — US_B012

Requer token. Cada utilizador só vê e altera o **seu** perfil.

### `GET /api/perfil`

```json
{ "id": 3, "nome": "Ana Ribeiro", "email": "ana@saudeclara.pt", "dataNascimento": "2010-05-14",
  "generoId": 1, "anoEscolaridadeId": 9, "fotoUrl": null }
```

### `PUT /api/perfil`

Corpo com `nome`, `dataNascimento`, `generoId`, `anoEscolaridadeId`, `fotoUrl` (URL `http(s)` ou `null`). `email` e `id` são ignorados (não se alteram). Devolve o perfil atualizado (200); 400 se algum valor for inválido.

## 6. Métricas

Requerem token. `active-users` e `resources-enrollments` só para **Manager** e **Administrador** (403 caso contrário).

### `GET /api/metrics/active-users` — US_B013

```json
{ "registered_users": 8, "active_users": 5 }
```

`registered_users` = todas as contas; `active_users` = contas no estado `Ativo`.

### `GET /api/metrics/resources-enrollments` — US_B014

```json
{ "active_resources": 3, "total_enrollments": 5 }
```

### `GET /api/metrics/users/<user_id>/completed-resources` — US_B015

```json
{ "user_id": 3, "completed_resources": 1 }
```

Cada utilizador consulta o seu próprio id; Manager/Administrador consultam qualquer um. 403 sem permissão; 404 se o utilizador não existe.

## 7. Erros comuns

| Código | `erro` |
|---|---|
| 401 | `Token em falta.` / `Token expirado.` / `Token inválido.` |
| 403 | `Sem permissão.` |
| 404 | Recurso não encontrado |
| 500 | `Erro interno do servidor.` |

`GET /api/health` → `{ "status": "ok", "sprint": "B" }`
