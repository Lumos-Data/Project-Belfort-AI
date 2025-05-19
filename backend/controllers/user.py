from flask import Blueprint, jsonify, g
from controllers.auth import token_required
from services.user_service import get_user_profile

user_bp = Blueprint("user", __name__)


@user_bp.route("/me", methods=["GET"])
@token_required  # ✅ This will populate g.user from Keycloak
def profile():
    user_id = g.user
    if not user_id:
        return jsonify({"error": "Unauthorized"}), 401

    profile = get_user_profile(user_id)
    if profile:
        return jsonify(profile), 200
    return jsonify({"message": "User not found"}), 404
