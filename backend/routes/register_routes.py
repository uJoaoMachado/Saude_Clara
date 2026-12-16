from flask import Blueprint, jsonify, request
from werkzeug.security import generate_password_hash

from config import Config
from db import execute, fetch_one
from validation import (
    IDADE_MINIMA,
    IDADE_SEM_CONSENTIMENTO,
    idade,
    validar_data_nascimento,
    validar_email,
    validar_nome,
    validar_opcao,
    validar_password,
)

register_bp = Blueprint("register", __name__, url_prefix="/api/auth")


@register_bp.post("/register")
def register():
    """US_B010 — registo de um novo utilizador (perfil Utilizador Registado)."""
    body = request.get_json(silent=True)
    if not isinstance(body, dict):
        return jsonify({"erro": "Corpo do pedido inválido."}), 400

    nome, erro = validar_nome(body.get("nome"))
    if erro:
        return jsonify({"erro": erro}), 400
    email, erro = validar_email(body.get("email"))
    if erro:
        return jsonify({"erro": erro}), 400
    erro = validar_password(body.get("password"))
    if erro:
        return jsonify({"erro": erro}), 400
    nascimento, erro = validar_data_nascimento(body.get("dataNascimento"))
    if erro:
        return jsonify({"erro": erro}), 400
    genero, erro = validar_opcao("genders", body.get("generoId"), "Género")
    if erro:
        return jsonify({"erro": erro}), 400
    ano, erro = validar_opcao("schoolyears", body.get("anoEscolaridadeId"), "Ano de escolaridade")
    if erro:
        return jsonify({"erro": erro}), 400

    anos = idade(nascimento)
    if anos < IDADE_MINIMA:
        return jsonify({"erro": f"É preciso ter pelo menos {IDADE_MINIMA} anos para se registar."}), 400
    consentimento = body.get("consentimentoParental") is True
    if anos < IDADE_SEM_CONSENTIMENTO and not consentimento:
        return jsonify({"erro": "É necessário o consentimento do encarregado de educação."}), 400

    if fetch_one("SELECT id FROM users WHERE LOWER(email) = %s", (email,)):
        return jsonify({"erro": "Já existe uma conta com este email."}), 409

    estado = "Ativo" if Config.REGISTO_AUTO_ATIVO else "Pendente"
    estado_id = fetch_one("SELECT id FROM userstates WHERE state = %s", (estado,))["id"]
    papel_id = fetch_one("SELECT id FROM roles WHERE name = %s", ("Utilizador Registado",))["id"]

    user_id = execute(
        """
        INSERT INTO users (name, email, password_hash, birth_date, gender_id, schoolyear_id,
                           parental_consent, userstate_id)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
        """,
        (nome, email, generate_password_hash(body["password"]), nascimento.isoformat(),
         genero, ano, int(consentimento), estado_id),
    )
    execute("INSERT INTO role_user (user_id, role_id) VALUES (%s, %s)", (user_id, papel_id))

    return jsonify({
        "message": "Conta criada com sucesso." if estado == "Ativo"
                   else "Conta criada. Aguarda ativação.",
        "utilizador": {"id": user_id, "nome": nome, "email": email, "perfil": "registado"},
        "estado": estado,
    }), 201
