from datetime import datetime, timedelta, timezone
from functools import wraps

import jwt
from flask import jsonify, request

from config import Config
from db import fetch_all

PRIVILEGED_ROLES = {"manager", "administrador"}


def create_session_token(user_id, email, expires_hours=8):
    payload = {
        "sub": str(user_id),
        "email": email,
        "exp": datetime.now(timezone.utc) + timedelta(hours=expires_hours),
    }
    return jwt.encode(payload, Config.JWT_SECRET_KEY, algorithm="HS256")


def user_roles(user_id):
    rows = fetch_all(
        "SELECT r.name FROM role_user ru JOIN roles r ON ru.role_id = r.id WHERE ru.user_id = %s",
        (user_id,),
    )
    return {(r["name"] or "").strip().lower() for r in rows}


def is_manager_or_admin(user_id):
    return bool(user_roles(user_id) & PRIVILEGED_ROLES)


def current_user_id():
    return int(request.user_data["sub"])


def require_token(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        auth_header = request.headers.get("Authorization", "")
        if not auth_header.startswith("Bearer "):
            return jsonify({"erro": "Token em falta."}), 401
        token = auth_header.split(" ", 1)[1].strip()
        try:
            data = jwt.decode(token, Config.JWT_SECRET_KEY, algorithms=["HS256"])
            int(data.get("sub"))
        except jwt.ExpiredSignatureError:
            return jsonify({"erro": "Token expirado."}), 401
        except (jwt.InvalidTokenError, TypeError, ValueError):
            return jsonify({"erro": "Token inválido."}), 401
        request.user_data = data
        return fn(*args, **kwargs)

    return wrapper


def require_manager(fn):
    """Só Manager ou Administrador (usar depois de @require_token)."""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        if not is_manager_or_admin(current_user_id()):
            return jsonify({"erro": "Sem permissão."}), 403
        return fn(*args, **kwargs)

    return wrapper
