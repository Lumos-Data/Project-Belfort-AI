from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from services.transaction_service import (buy_stock, sell_stock, get_user_transactions, 
                                         get_user_portfolio, get_historic_user_portfolio,
                                         withdraw_from_balance, 
                                         get_investment_account_info)

transaction_controller = Blueprint('transaction', __name__)

@transaction_controller.route('/buy/<string:stock_id>', methods=['POST'])
@jwt_required()
def buy(stock_id):
    user_id = get_jwt_identity()
    data = request.get_json()
    
    if not data:
        return jsonify({"error": "No data provided"}), 400
    
    quantity = data.get('nrOfItems')
    if not quantity:
        return jsonify({"error": "Quantity is required"}), 400
    
    try:
        quantity = int(quantity)
        if quantity <= 0:
            return jsonify({"error": "Quantity must be a positive integer"}), 400
    except ValueError:
        return jsonify({"error": "Quantity must be a valid integer"}), 400
    
    result, status_code = buy_stock(user_id, stock_id, quantity)
    
    return jsonify(result), status_code

@transaction_controller.route('/sell/<string:stock_id>', methods=['POST'])
@jwt_required()
def sell(stock_id):
    user_id = get_jwt_identity()
    data = request.get_json()
    
    if not data:
        return jsonify({"error": "No data provided"}), 400
    
    quantity = data.get('quantity')
    if not quantity:
        return jsonify({"error": "Quantity is required"}), 400
    
    try:
        quantity = int(quantity)
        if quantity <= 0:
            return jsonify({"error": "Quantity must be a positive integer"}), 400
    except ValueError:
        return jsonify({"error": "Quantity must be a valid integer"}), 400
    
    result, status_code = sell_stock(user_id, stock_id, quantity)
    
    return jsonify(result), status_code

@transaction_controller.route('', methods=['GET'])
@jwt_required()
def get_transactions():
    user_id = get_jwt_identity()
    
    transactions, status_code = get_user_transactions(user_id)
    
    return jsonify(transactions), status_code

@transaction_controller.route('/portfolio', methods=['GET'])
@jwt_required()
def get_portfolio():
    user_id = get_jwt_identity()
    
    portfolio, status_code = get_user_portfolio(user_id)
    
    return jsonify(portfolio), status_code

@transaction_controller.route('/portfolio/historic', methods=['GET'])
@jwt_required()
def get_historic_portfolio():
    user_id = get_jwt_identity()
    from_date = request.args.get('from_date')
    to_date = request.args.get('to_date')
    
    if not from_date or not to_date:
        return jsonify({"error": "from_date and to_date parameters are required"}), 400
    
    portfolio, status_code = get_historic_user_portfolio(user_id, from_date, to_date)
    
    return jsonify(portfolio), status_code

@transaction_controller.route('/withdraw', methods=['POST'])
@jwt_required()
def withdraw():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    if not data:
        return jsonify({"error": "No data provided"}), 400
    
    amount = data.get('amount')
    iban = data.get('iban')
    bic = data.get('bic')
    
    if not amount:
        return jsonify({"error": "Amount is required"}), 400

    if not iban:
        return jsonify({"error": "IBAN is required"}), 400
        
    if not bic:
        return jsonify({"error": "BIC is required"}), 400
    
    try:
        amount = float(amount)
        if amount <= 0:
            return jsonify({"error": "Amount must be a positive number"}), 400
    except ValueError:
        return jsonify({"error": "Amount must be a valid number"}), 400
    
    result, status_code = withdraw_from_balance(user_id, amount, iban, bic)
    
    return jsonify(result), status_code

@transaction_controller.route('/investment-account', methods=['GET'])
@jwt_required()
def investment_account():
    account_info, status_code = get_investment_account_info()
    
    return jsonify(account_info), status_code
