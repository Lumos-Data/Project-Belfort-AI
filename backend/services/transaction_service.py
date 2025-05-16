from models.transaction import Transaction
from models.user_product import UserProduct
from models.user import User
from models.product import Product
from extensions import db
from sqlalchemy.exc import SQLAlchemyError
from flask import current_app


def buy_stock(user_id, product_symbol, quantity):
    try:
        user = User.query.get(user_id)
        if not user:
            return {"error": "User not found"}, 404
        product = Product.query.filter_by(symbol=product_symbol).first()
        if not product:
            return {"error": f"Product {product_symbol} not found"}, 404
        total_cost = product.current_price * quantity
        if user.balance < total_cost:
            return {"error": "Insufficient funds"}, 400

        old_balance = user.balance
        user.balance -= total_cost

        txn = Transaction(
            user_id=user_id,
            product_id=product.id,
            transaction_type="buy",
            quantity=quantity,
            price_per_unit=product.current_price,
            total_amount=total_cost,
        )
        db.session.add(txn)

        # record individual UserProduct entries
        for _ in range(quantity):
            db.session.add(
                UserProduct(
                    user_id=user_id,
                    product_id=product.id,
                    purchase_price=product.current_price,
                )
            )

        db.session.commit()
        return {"old_cash_amount": old_balance, "new_cash_amount": user.balance}, 201

    except SQLAlchemyError as e:
        db.session.rollback()
        current_app.logger.error(f"DB error in buy_stock: {e}")
        return {"error": "Database error"}, 500


def sell_stock(user_id, product_symbol, quantity):
    try:
        user = User.query.get(user_id)
        if not user:
            return {"error": "User not found"}, 404
        product = Product.query.filter_by(symbol=product_symbol).first()
        if not product:
            return {"error": f"Product {product_symbol} not found"}, 404

        user_products = UserProduct.query.filter_by(
            user_id=user_id, product_id=product.id
        ).all()
        if len(user_products) < quantity:
            return {"error": "Insufficient quantity"}, 400

        total_sale = product.current_price * quantity
        old_balance = user.balance
        user.balance += total_sale

        txn = Transaction(
            user_id=user_id,
            product_id=product.id,
            transaction_type="sell",
            quantity=quantity,
            price_per_unit=product.current_price,
            total_amount=total_sale,
        )
        db.session.add(txn)

        # delete the oldest UserProduct entries first (FIFO)
        for up in user_products[:quantity]:
            db.session.delete(up)

        db.session.commit()
        return {"old_cash_amount": old_balance, "new_cash_amount": user.balance}, 200

    except SQLAlchemyError as e:
        db.session.rollback()
        current_app.logger.error(f"DB error in sell_stock: {e}")
        return {"error": "Database error"}, 500


def get_user_transactions(user_id):
    try:
        txns = (
            Transaction.query.filter_by(user_id=user_id)
            .order_by(Transaction.timestamp.desc())
            .all()
        )
        result = []
        for t in txns:
            result.append(
                {
                    "id": t.id,
                    "product_symbol": t.product.symbol,
                    "transaction_type": t.transaction_type,
                    "quantity": t.quantity,
                    "price_per_unit": t.price_per_unit,
                    "total_amount": t.total_amount,
                    "timestamp": t.timestamp.isoformat(),
                }
            )
        return result, 200

    except Exception as e:
        current_app.logger.error(f"Error in get_user_transactions: {e}")
        return {"error": "Unexpected error"}, 500
