import os
import secrets
from pathlib import Path
from typing import ClassVar

from dotenv import load_dotenv

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent


class Config:
    # Se não houver chave no .env, gera-se uma aleatória (os tokens deixam de valer ao reiniciar).
    SECRET_KEY = os.getenv("FLASK_SECRET_KEY") or secrets.token_hex(32)
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY") or secrets.token_hex(32)
    # Ficheiro SQLite (criado e preenchido automaticamente). ":memory:" para testes.
    DB_PATH = os.getenv("DB_PATH", str(BASE_DIR / "saude_clara.db"))
    # Novas contas ficam logo "Ativo" (demo). Pôr false para ficarem "Pendente".
    REGISTO_AUTO_ATIVO = os.getenv("REGISTO_AUTO_ATIVO", "true").lower() == "true"
    DEBUG = os.getenv("FLASK_DEBUG", "false").lower() == "true"
    CORS_ORIGINS: ClassVar[list[str]] = [
        o.strip()
        for o in os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",")
        if o.strip()
    ]
