from flask import Blueprint, request, jsonify, g
import requests
from controllers.auth import token_required

agent_controller = Blueprint("agent", __name__)


@agent_controller.route("/chat", methods=["POST", "OPTIONS"])
@token_required
def chat():
    user_id = g.user
    data = request.get_json()
    message = data.get("message")

    if not message:
        return jsonify({"error": "Message is required"}), 400

    try:
        headers = {
            "Authorization": request.headers.get(
                "Authorization"
            )  # forward original user token
        }
        response = requests.post(
            "http://agent:8888/chat",
            json={"message": message, "session_id": user_id},
            headers=headers,  # pass token through
            timeout=30,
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
