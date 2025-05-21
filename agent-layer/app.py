# ./agent-layer/app.py
from flask import Flask, request, jsonify
from flask import request
from agent import handle_user_message
from langchain_core.messages import BaseMessage
from flask_cors import CORS  # Add this import
import uuid
import logging


app = Flask(__name__)

# Enable CORS
CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})

# Session memory store: session_id → list of messages
session_store: dict[str, list[BaseMessage]] = {}


@app.route("/chat", methods=["POST"])
def chat():
    user_token = request.headers.get("Authorization")
    data = request.get_json()
    user_message = data.get("message")
    session_id = data.get("session_id") or str(
        uuid.uuid4()
    )  # auto-generate if not given

    if not user_message:
        return jsonify({"error": "No message provided"}), 400

    # Load session memory
    messages = session_store.get(session_id, [])

    # Call the agent
    result = handle_user_message(user_message, previous_messages=messages)

    # Save updated messages
    session_store[session_id] = result.get("messages", [])

    # Return output
    return jsonify(
        {
            "session_id": session_id,
            "user_input": result["user_input"],
            "parsed_command": result["parsed_command"],
            "api_response": result["api_response"],
        }
    )


if __name__ == "__main__":
    logging.basicConfig(
        level=logging.INFO, format="%(asctime)s %(levelname)s: %(message)s"
    )
    logging.info("🚀 Starting Flask app")
    app.run(host="0.0.0.0", port=8888)
