from flask import Blueprint, jsonify, request

from auth import current_user_id, require_token
from db import execute, fetch_one
from validation import validar_data_nascimento, validar_nome, validar_opcao

profile_bp = Blueprint("profile", __name__, url_prefix="/api")

_SELECT = """
    SELECT id, name, email, birth_date, gender_id, schoolyear_id, photo_url
    FROM users WHERE id = %s
"""


def _como_json(u):
    return {
        "id": u["id"],
        "nome": u["name"],
        "email": u["email"],
        "dataNascimento": u["birth_date"],
        "generoId": u["gender_id"],
        "anoEscolaridadeId": u["schoolyear_id"],
        "fotoUrl": u["photo_url"],
    }


@profile_bp.get("/perfil")
@require_token
def get_perfil():
    """US_B012 — perfil do utilizador autenticado."""
    u = fetch_one(_SELECT, (current_user_id(),))
    if not u:
        return jsonify({"erro": "Utilizador não encontrado."}), 404
    return jsonify(_como_json(u)), 200


@profile_bp.put("/perfil")
@require_token
def put_perfil():
    """US_B012 — atualizar o próprio perfil. O email e o id não se alteram."""
    uid = current_user_id()
    atual = fetch_one(_SELECT, (uid,))
    if not atual:
        return jsonify({"erro": "Utilizador não encontrado."}), 404

    body = request.get_json(silent=True)
    if not isinstance(body, dict):
        return jsonify({"erro": "Corpo do pedido inválido."}), 400

    nome, erro = validar_nome(body.get("nome"))
    if erro:
        return jsonify({"erro": erro}), 400

    # Data: se vier vazia mantém-se a atual (obrigatória no registo).
    nasc = body.get("dataNascimento")
    if nasc in (None, ""):
        nasc_txt = atual["birth_date"]
    else:
        d, erro = validar_data_nascimento(nasc)
        if erro:
            return jsonify({"erro": erro}), 400
        nasc_txt = d.isoformat()

    genero, erro = validar_opcao("genders", body.get("generoId"), "Género")
    if erro:
        return jsonify({"erro": erro}), 400
    ano, erro = validar_opcao("schoolyears", body.get("anoEscolaridadeId"), "Ano de escolaridade")
    if erro:
        return jsonify({"erro": erro}), 400

    foto = body.get("fotoUrl")
    if foto in ("",):
        foto = None
    if foto is not None and (not isinstance(foto, str) or len(foto) > 500
                             or not foto.lower().startswith(("http://", "https://"))):
        return jsonify({"erro": "URL da fotografia inválido."}), 400

    execute(
        "UPDATE users SET name = %s, birth_date = %s, gender_id = %s, schoolyear_id = %s, photo_url = %s"
        " WHERE id = %s",
        (nome, nasc_txt, genero, ano, foto, uid),
    )
    return jsonify(_como_json(fetch_one(_SELECT, (uid,)))), 200
