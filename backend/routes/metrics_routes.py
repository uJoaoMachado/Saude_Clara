from flask import Blueprint, jsonify

from auth import current_user_id, is_manager_or_admin, require_manager, require_token
from db import fetch_one

metrics_bp = Blueprint("metrics", __name__, url_prefix="/api/metrics")

@metrics_bp.get("/active-users")
@require_token
@require_manager
def active_users():
    """US_B013 — utilizadores registados (total) e ativos (estado 'Ativo'). Manager/Admin."""
    row = fetch_one(
        """
        SELECT COUNT(*) AS total
        FROM users u
        JOIN userstates us ON u.userstate_id = us.id
        WHERE LOWER(us.state) = 'ativo'
        """
    )
    registered = fetch_one("SELECT COUNT(*) AS total FROM users")
    return jsonify({
        "registered_users": int(registered["total"]) if registered else 0,
        "active_users": int(row["total"]) if row else 0,
    }), 200


@metrics_bp.get("/resources-enrollments")
@require_token
@require_manager
def resources_and_enrollments():
    """US_B014 — total de recursos 'Ativo' e total de inscrições (linhas de resource_user)."""
    active_row = fetch_one(
        """
        SELECT COUNT(*) AS total
        FROM resources r
        JOIN resourcestates rs ON r.resourcestate_id = rs.id
        WHERE LOWER(rs.state) = 'ativo'
        """
    )
    enrollments_row = fetch_one(
        """
        SELECT COUNT(*) AS total
        FROM resource_user
        """
    )
    return jsonify({
        "active_resources": int(active_row["total"]) if active_row else 0,
        "total_enrollments": int(enrollments_row["total"]) if enrollments_row else 0,
    }), 200


@metrics_bp.get("/users/<int:user_id>/completed-resources")
@require_token
def user_completed_resources(user_id):
    """US_B015 — total de recursos concluídos (completed_at preenchido) por um utilizador."""
    requester_id = current_user_id()

    # Cada utilizador vê os seus próprios dados; Manager e Administrador veem os de qualquer um.
    if requester_id != user_id and not is_manager_or_admin(requester_id):
        return jsonify({"erro": "Sem permissão para consultar este utilizador."}), 403

    user = fetch_one("SELECT id FROM users WHERE id = %s", (user_id,))
    if not user:
        return jsonify({"erro": "Utilizador não encontrado."}), 404

    row = fetch_one(
        """
        SELECT COUNT(*) AS total
        FROM resource_user
        WHERE user_id = %s
          AND completed_at IS NOT NULL
        """,
        (user_id,),
    )
    return jsonify({
        "user_id": user_id,
        "completed_resources": int(row["total"]) if row else 0,
    }), 200
