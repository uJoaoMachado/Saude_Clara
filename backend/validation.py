"""Validações partilhadas entre registo (B010) e perfil (B012)."""
import re
from datetime import UTC, date, datetime

from db import fetch_one

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
IDADE_MINIMA = 13           # abaixo disto não é possível registar
IDADE_SEM_CONSENTIMENTO = 16  # abaixo disto é preciso consentimento do encarregado de educação


def hoje_utc():
    return datetime.now(UTC).date()


def idade(nascimento, hoje=None):
    hoje = hoje or hoje_utc()
    return hoje.year - nascimento.year - ((hoje.month, hoje.day) < (nascimento.month, nascimento.day))


def validar_nome(valor):
    nome = (valor or "").strip() if isinstance(valor, str) else ""
    if not 2 <= len(nome) <= 100:
        return None, "O nome deve ter entre 2 e 100 caracteres."
    return nome, None


def validar_email(valor):
    email = (valor or "").strip().lower() if isinstance(valor, str) else ""
    if len(email) > 254 or not EMAIL_RE.match(email):
        return None, "Email inválido."
    return email, None


def validar_password(valor):
    if not isinstance(valor, str) or len(valor) < 8:
        return "A palavra-passe deve ter pelo menos 8 caracteres."
    if not (re.search(r"[A-Za-z]", valor) and re.search(r"\d", valor)):
        return "A palavra-passe deve ter letras e números."
    return None


def validar_data_nascimento(valor):
    """Devolve (date, erro). Formato AAAA-MM-DD."""
    try:
        if not (isinstance(valor, str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}", valor)):
            raise ValueError
        d = date.fromisoformat(valor)
    except (TypeError, ValueError):
        return None, "Data de nascimento inválida (formato AAAA-MM-DD)."
    if d > hoje_utc() or idade(d) > 120:
        return None, "Data de nascimento inválida."
    return d, None


def validar_opcao(tabela, valor, rotulo):
    """Género / ano de escolaridade: opcional (None) ou id existente. Devolve (id, erro)."""
    if valor in (None, ""):
        return None, None
    if isinstance(valor, bool) or not isinstance(valor, int):
        return None, f"{rotulo} inválido."
    if not fetch_one(f"SELECT id FROM {tabela} WHERE id = %s", (valor,)):  # tabela vem do código, não do utilizador
        return None, f"{rotulo} inválido."
    return valor, None
