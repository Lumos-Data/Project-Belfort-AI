# .controllers/auth.py
from flask import Blueprint, request, jsonify, current_app, g
from keycloak import KeycloakOpenID
from keycloak.exceptions import KeycloakAuthenticationError
from functools import wraps
import os
import uuid

from services.user_service import create_user_if_not_exists

keycloak_openid = KeycloakOpenID(
    server_url=os.getenv("KC_SERVER_URL", "http://keycloak:8080/"),
    client_id=os.getenv("KC_CLIENT_ID", "backend"),
    realm_name=os.getenv("KC_REALM", "belfort-agent"),
    client_secret_key=os.getenv("KC_CLIENT_SECRET", "uqDqJJa75UvIIN8gaILItzGxoLUgAxVq"),
)

auth_bp = Blueprint("auth", __name__)


def token_required(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        if request.method == "OPTIONS":
            # ✅ Let preflight pass through unchallenged
            return "", 200

        auth_header = request.headers.get("Authorization", None)
        if not auth_header or not auth_header.startswith("Bearer "):
            return jsonify({"msg": "Missing or invalid Authorization header"}), 401

        token = auth_header.split()[1]
        try:
            user_info = keycloak_openid.userinfo(token)
            g.user = user_info.get("sub")
            email = user_info.get("email")
            name = user_info.get("name")
            create_user_if_not_exists(g.user, email, name)

            current_app.logger.info(f"✅ Token validated, user: {g.user}")
            return f(*args, **kwargs)

        except KeycloakAuthenticationError as e:
            current_app.logger.error(f"Token decode failed: {e}")
            return jsonify({"msg": "Invalid or expired token"}), 401
        except Exception as e:
            current_app.logger.exception("Token validation error with Keycloak")
            return jsonify({"msg": "Keycloak unreachable or token invalid"}), 500

    return wrapper


@auth_bp.route("/verify", methods=["GET"])
@token_required
def verify():
    return jsonify({"user_id": g.user}), 200
