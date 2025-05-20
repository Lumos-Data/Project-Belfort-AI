from flask import Blueprint, request, jsonify, g
from flask_jwt_extended import jwt_required, get_jwt_identity
import requests

agent_controller = Blueprint("agent", __name__)


@agent_controller.route("/chat", methods=["POST"])
@jwt_required()
def chat():
    user_id = g.user
    data = request.get_json()
    message = data.get("message")

    if not message:
        return jsonify({"error": "Message is required"}), 400

    try:
        response = requests.post(
            "http://localhost:8888/chat",  # if using Docker, update to http://agent-layer:8888/chat
            json={"message": message, "session_id": user_id},
            headers={ "Authorization": request.headers.get("Authorization") },
            timeout=10,
        )
        response.raise_for_status()
        result = response.json()
    except Exception as e:
        return jsonify({"error": f"Agent service unavailable: {e}"}), 500

    return jsonify(
        {
            "user_id": user_id,
            "response": result["api_response"],
            "parsed_command": result["parsed_command"],
        }
    )
