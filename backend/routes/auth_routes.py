from flask import Blueprint, jsonify, request
from werkzeug.security import check_password_hash

from auth import create_session_token, user_roles
from db import fetch_one

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


def _perfil_de(user_id):
    roles = user_roles(user_id)
    if "administrador" in roles:
        return "administrador"
    if "manager" in roles:
        return "manager"
    return "registado"


@auth_bp.post("/login")
def login():
    body = request.get_json(silent=True) or {}
    email = (body.get("email") or "").strip().lower() if isinstance(body.get("email"), str) else ""
    password = body.get("password") if isinstance(body.get("password"), str) else ""

    if not email or not password:
        return jsonify({"erro": "Os campos 'email' e 'password' são obrigatórios."}), 400

    user = fetch_one(
        """
        SELECT u.id, u.name, u.email, u.password_hash, us.state AS account_state
        FROM users u
        LEFT JOIN userstates us ON u.userstate_id = us.id
        WHERE LOWER(u.email) = %s
        LIMIT 1
        """,
        (email,),
    )

    if not user or not user.get("password_hash") or not check_password_hash(user["password_hash"], password):
        return jsonify({"erro": "Credenciais inválidas."}), 401

    # Só contas "Ativo" iniciam sessão (Pendente, Inativo e Bloqueado são recusados).
    account_state = (user.get("account_state") or "").strip().lower()
    if account_state != "ativo":
        shown_state = user.get("account_state") or "sem estado"
        return jsonify({"erro": f"A conta não está ativa (estado: {shown_state})."}), 403

    token = create_session_token(user_id=user["id"], email=user["email"])
    return jsonify({
        "message": "Login realizado com sucesso.",
        "token": token,
        "token_type": "Bearer",
        "utilizador": {
            "id": user["id"],
            "nome": user["name"],
            "email": user["email"],
            "perfil": _perfil_de(user["id"]),
        },
    }), 200
