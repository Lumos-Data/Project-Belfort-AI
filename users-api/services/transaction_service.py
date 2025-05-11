from extensions import db
from models.transaction import Transaction, UserProduct
from models.user import User
from models.product import Product
from sqlalchemy.exc import SQLAlchemyError
from flask import current_app
from sqlalchemy import func
from collections import defaultdict

def buy_stock(user_id, product_symbol, quantity):
    try:
        user = User.query.get(user_id)
        if not user:
            return {"error": "User not found"}, 404
        
        product = Product.query.filter_by(symbol=product_symbol).first()
        if not product:
            return {"error": f"Product with symbol {product_symbol} not found"}, 404
        
        total_cost = product.current_price * quantity
        
        if user.balance < total_cost:
            return {"error": "Insufficient funds"}, 400
        
        old_cash_amount = user.balance
        user.balance -= total_cost
        
        transaction = Transaction(
            user_id=user_id,
            product_id=product.id,
            transaction_type="buy",
            quantity=quantity,
            price_per_unit=product.current_price,
            total_amount=total_cost
        )
        
        # One UserProduct record for every item bought (e.g. APPL 3 times) so we can model
        # portfolio performance increase (relative in %) if the user buys/sells other items afterwards
        user_products = []
        for _ in range(quantity):
            user_product = UserProduct(
                user_id=user_id,
                product_id=product.id,
                purchase_price=product.current_price
            )
            user_products.append(user_product)
        
        db.session.add(transaction)
        for up in user_products:
            db.session.add(up)
        db.session.commit()
        
        return {
            "old_cash_amount": old_cash_amount,
            "new_cash_amount": user.balance
        }, 201
        
    except SQLAlchemyError as e:
        db.session.rollback()
        current_app.logger.error(f"Database error during buy operation: {str(e)}")
        return {"error": "Database error occurred"}, 500
    except Exception as e:
        db.session.rollback()
        current_app.logger.error(f"Error during buy operation: {str(e)}")
        return {"error": "An unexpected error occurred"}, 500

def sell_stock(user_id, product_symbol, quantity):
    try:
        user = User.query.get(user_id)
        if not user:
            return {"error": "User not found"}, 404
        
        product = Product.query.filter_by(symbol=product_symbol).first()
        if not product:
            return {"error": f"Product with symbol {product_symbol} not found"}, 404
        
        user_products = UserProduct.query.filter_by(user_id=user_id, product_id=product.id).all()
        if len(user_products) < quantity:
            return {"error": f"Insufficient stock. You only have {len(user_products)} of {product_symbol}"}, 400
        
        total_sale_amount = product.current_price * quantity
        old_cash_amount = user.balance
        user.balance += total_sale_amount
        
        transaction = Transaction(
            user_id=user_id,
            product_id=product.id,
            transaction_type="sell",
            quantity=quantity,
            price_per_unit=product.current_price,
            total_amount=total_sale_amount
        )
        
        # Delete the UserProduct entries (oldest first) - FIFO
        products_to_delete = UserProduct.query.filter_by(user_id=user_id, product_id=product.id).order_by(UserProduct.purchase_date).limit(quantity).all()
        
        for up in products_to_delete:
            db.session.delete(up)
        
        # DB transaction rolls back if one part fails!
        db.session.add(transaction)
        db.session.commit()
        
        return {
            "old_cash_amount": old_cash_amount,
            "new_cash_amount": user.balance
        }, 200
        
    except SQLAlchemyError as e:
        db.session.rollback()
        current_app.logger.error(f"Database error during sell operation: {str(e)}")
        return {"error": "Database error occurred"}, 500
    except Exception as e:
        db.session.rollback()
        current_app.logger.error(f"Error during sell operation: {str(e)}")
        return {"error": "An unexpected error occurred"}, 500

def get_user_transactions(user_id):
    try:
        user = User.query.get(user_id)
        if not user:
            return {"error": "User not found"}, 404
            
        transactions = Transaction.query.filter_by(user_id=user_id).order_by(Transaction.timestamp.desc()).all()
        
        result = []
        for t in transactions:
            product = Product.query.get(t.product_id)
            
            transaction_data = {
                "id": t.id,
                "product_symbol": product.symbol,
                "product_name": product.company_name,
                "transaction_type": t.transaction_type,
                "quantity": t.quantity,
                "price_per_unit": t.price_per_unit,
                "total_amount": t.total_amount,
                "timestamp": t.timestamp.isoformat()
            }
            
            result.append(transaction_data)
            
        return result, 200
        
    except SQLAlchemyError as e:
        current_app.logger.error(f"Database error during transactions lookup: {str(e)}")
        return {"error": "Database error occurred"}, 500
    except Exception as e:
        current_app.logger.error(f"Error during transactions lookup: {str(e)}")
        return {"error": "An unexpected error occurred"}, 500

def get_user_portfolio(user_id):
    try:
        user = User.query.get(user_id)
        if not user:
            return {"error": "User not found"}, 404
            
        portfolio_items = db.session.query(
            UserProduct.product_id,
            func.count(UserProduct.id).label('quantity'),
            func.avg(UserProduct.purchase_price).label('avg_purchase_price')
        ).filter(
            UserProduct.user_id == user_id
        ).group_by(
            UserProduct.product_id
        ).all()
        
        result = []
        total_portfolio_value = 0
        
        for item in portfolio_items:
            product = Product.query.get(item.product_id)
            if not product:
                continue
                
            current_value = product.current_price * item.quantity
            total_portfolio_value += current_value
            
            # Calculate profit/loss
            cost_basis = item.avg_purchase_price * item.quantity
            profit_loss = current_value - cost_basis
            profit_loss_percent = (profit_loss / cost_basis) * 100 if cost_basis > 0 else 0
            
            portfolio_item = {
                "product_id": product.id,
                "symbol": product.symbol,
                "company_name": product.company_name,
                "quantity": item.quantity,
                "avg_purchase_price": item.avg_purchase_price,
                "current_price": product.current_price,
                "current_value": current_value,
                "profit_loss": profit_loss,
                "profit_loss_percent": profit_loss_percent
            }
            
            result.append(portfolio_item)
            
        # Add portfolio summary
        portfolio_summary = {
            "total_portfolio_value": total_portfolio_value,
            "cash_balance": user.balance,
            "total_assets": total_portfolio_value + user.balance,
            "items": result
        }
        
        return portfolio_summary, 200
        
    except SQLAlchemyError as e:
        current_app.logger.error(f"Database error during portfolio lookup: {str(e)}")
        return {"error": "Database error occurred"}, 500
    except Exception as e:
        current_app.logger.error(f"Error during portfolio lookup: {str(e)}")
        return {"error": "An unexpected error occurred"}, 500