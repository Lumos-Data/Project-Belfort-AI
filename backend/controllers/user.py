from flask import Blueprint, jsonify, request
from extensions import db
from models.user import User
from models.transaction import Transaction
from models.user_product import UserProduct
from models.product import Product
from sqlalchemy import func

user_bp = Blueprint("user", __name__)


# Get user profile\@user_bp.route('/me', methods=['GET'])
def profile():
    user = User.query.get(request.user)
    if not user:
        return jsonify({"error": "User not found"}), 404
    return jsonify({"email": user.email, "balance": user.balance}), 200


# Get portfolio\@user_bp.route('/portfolio', methods=['GET'])
def portfolio():
    # Implementation similar to earlier
    # ...
    return jsonify({"portfolio": "todo"}), 200
