"""Acesso à base de dados (SQLite, simples).

Mantém a interface fetch_one / fetch_all do código anterior e aceita os
marcadores %s (PyMySQL) — são convertidos para ?, por isso as queries
parametrizadas do Rafael continuam a funcionar sem alterações.
"""
import sqlite3
from pathlib import Path

from config import Config

_SCHEMA = Path(__file__).parent / "database" / "schema.sql"
_memory_conn = None


def _connect():
    global _memory_conn
    if Config.DB_PATH == ":memory:":
        if _memory_conn is None:
            _memory_conn = sqlite3.connect(":memory:", check_same_thread=False)
            _memory_conn.row_factory = sqlite3.Row
        return _memory_conn
    conn = sqlite3.connect(Config.DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def _close(conn):
    if conn is not _memory_conn:
        conn.close()


def _sql(query):
    return query.replace("%s", "?")


def init_db(force=False):
    """Cria as tabelas e carrega os dados de exemplo (só se a BD ainda estiver vazia)."""
    from database.seed import seed

    global _memory_conn
    if force:
        if Config.DB_PATH == ":memory:":
            if _memory_conn is not None:
                _memory_conn.close()
            _memory_conn = None
        else:
            Path(Config.DB_PATH).unlink(missing_ok=True)
    conn = _connect()
    try:
        conn.executescript(_SCHEMA.read_text(encoding="utf-8"))
        vazio = conn.execute("SELECT COUNT(*) FROM users").fetchone()[0] == 0
        if vazio:
            seed(conn)
    finally:
        _close(conn)


def fetch_one(query, params=()):
    conn = _connect()
    try:
        row = conn.execute(_sql(query), params).fetchone()
        return dict(row) if row else None
    finally:
        _close(conn)


def fetch_all(query, params=()):
    conn = _connect()
    try:
        return [dict(r) for r in conn.execute(_sql(query), params).fetchall()]
    finally:
        _close(conn)


def execute(query, params=()):
    """INSERT/UPDATE/DELETE. Devolve o id da última linha inserida."""
    conn = _connect()
    try:
        cur = conn.execute(_sql(query), params)
        conn.commit()
        return cur.lastrowid
    finally:
        _close(conn)
