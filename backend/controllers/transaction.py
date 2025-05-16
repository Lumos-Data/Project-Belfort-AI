from flask import Blueprint, jsonify, request
from services.transaction_service import buy_stock, sell_stock, get_user_transactions
from controllers.auth import token_required


trans_bp = Blueprint("transaction", __name__)


@trans_bp.route("/buy", methods=["POST"])
@token_required
def buy():
    data = request.json
    result, status = buy_stock(request.user, data["symbol"], data["quantity"])
    return jsonify(result), status


@trans_bp.route("/sell", methods=["POST"])
@token_required
def sell():
    data = request.json
    result, status = sell_stock(request.user, data["symbol"], data["quantity"])
    return jsonify(result), status


@trans_bp.route("/", methods=["GET"])
@token_required
def history():
    result = get_user_transactions(request.user)
    return jsonify(result)
