from flask import Blueprint, request, jsonify, current_app
from keycloak import KeycloakOpenID
import os

# Initialize Keycloak client\
keycloak_openid = KeycloakOpenID(
    server_url=os.getenv("KC_SERVER_URL"),
    client_id=os.getenv("KC_CLIENT_ID"),
    realm_name=os.getenv("KC_REALM"),
    client_secret_key=os.getenv("KC_CLIENT_SECRET"),
)

auth_bp = Blueprint("auth", __name__)


def token_required(f):
    from functools import wraps

    @wraps(f)
    def decorator(*args, **kwargs):
        auth = request.headers.get("Authorization", None)
        if not auth or not auth.startswith("Bearer "):
            return jsonify({"msg": "Missing or invalid Authorization header"}), 401
        token = auth.split()[1]
        try:
            # Introspect token
            active = keycloak_openid.introspect(token)
            if not active.get("active"):
                raise Exception("Token not active")
            request.user = active["sub"]
        except Exception as e:
            current_app.logger.error(f"Token introspection failed: {e}")
            return jsonify({"msg": "Invalid token"}), 401
        return f(*args, **kwargs)

    return decorator


@auth_bp.route("/verify", methods=["GET"])
@token_required
def verify():
    return jsonify({"user_id": request.user}), 200
