-- B009 — Esquema simplificado da base de dados (SQLite).
-- Só tem as tabelas que a plataforma usa nesta Sprint. O modelo completo
-- (30 tabelas) está no Modelo Relacional da Sprint A.

CREATE TABLE IF NOT EXISTS genders (
    id   INTEGER PRIMARY KEY,
    name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS schoolyears (
    id   INTEGER PRIMARY KEY,
    name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS userstates (      -- Pendente, Ativo, Inativo, Bloqueado
    id    INTEGER PRIMARY KEY,
    state TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS roles (           -- Administrador, Manager, Utilizador Registado
    id   INTEGER PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS users (
    id                INTEGER PRIMARY KEY AUTOINCREMENT,
    name              TEXT NOT NULL,
    email             TEXT NOT NULL UNIQUE,
    password_hash     TEXT NOT NULL,
    birth_date        TEXT,                  -- AAAA-MM-DD
    gender_id         INTEGER REFERENCES genders(id),
    schoolyear_id     INTEGER REFERENCES schoolyears(id),
    photo_url         TEXT,
    parental_consent  INTEGER NOT NULL DEFAULT 0,
    userstate_id      INTEGER NOT NULL REFERENCES userstates(id),
    created_at        TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS role_user (
    user_id INTEGER NOT NULL REFERENCES users(id),
    role_id INTEGER NOT NULL REFERENCES roles(id),
    PRIMARY KEY (user_id, role_id)
);

CREATE TABLE IF NOT EXISTS resourcestates (  -- Rascunho, Ativo, Inativo
    id    INTEGER PRIMARY KEY,
    state TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS resources (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    title            TEXT NOT NULL,
    description      TEXT,
    resourcestate_id INTEGER NOT NULL REFERENCES resourcestates(id)
);

CREATE TABLE IF NOT EXISTS resource_user (   -- inscrição de um utilizador num recurso
    user_id      INTEGER NOT NULL REFERENCES users(id),
    resource_id  INTEGER NOT NULL REFERENCES resources(id),
    enrolled_at  TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completed_at TEXT,                       -- preenchido = concluído
    PRIMARY KEY (user_id, resource_id)
);

CREATE TABLE IF NOT EXISTS questionnaires (  -- questionário inicial / final
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    kind  TEXT NOT NULL CHECK (kind IN ('inicial', 'final'))
);

CREATE TABLE IF NOT EXISTS questions (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    questionnaire_id INTEGER NOT NULL REFERENCES questionnaires(id),
    text             TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS answers (         -- resposta de um utilizador (escala 1-5)
    user_id     INTEGER NOT NULL REFERENCES users(id),
    question_id INTEGER NOT NULL REFERENCES questions(id),
    value       INTEGER NOT NULL CHECK (value BETWEEN 1 AND 5),
    PRIMARY KEY (user_id, question_id)
);
