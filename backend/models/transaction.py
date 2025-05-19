# models/transaction.py
from extensions import db
from datetime import datetime


class Transaction(db.Model):
    __tablename__ = "transaction"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.String(36), db.ForeignKey("user.id"), nullable=False)
    product_id = db.Column(db.Integer, db.ForeignKey("product.id"), nullable=True)
    transaction_type = db.Column(db.String(15), nullable=False)
    quantity = db.Column(db.Integer, nullable=True)
    price_per_unit = db.Column(db.Float, nullable=True)
    total_amount = db.Column(db.Float, nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    iban = db.Column(db.String(34), nullable=True)
    bic = db.Column(db.String(11), nullable=True)

    user = db.relationship("User", backref=db.backref("transactions", lazy=True))
    product = db.relationship("Product", backref=db.backref("transactions", lazy=True))

    def __repr__(self):
        return (
            f"<Transaction {self.id}> - {self.transaction_type} - {self.total_amount}"
        )


class UserProduct(db.Model):
    __tablename__ = "user_product"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.String(36), db.ForeignKey("user.id"), nullable=False)
    product_id = db.Column(db.Integer, db.ForeignKey("product.id"), nullable=False)
    purchase_price = db.Column(db.Float, nullable=False)
    purchase_date = db.Column(db.DateTime, default=datetime.utcnow)

    user = db.relationship("User", backref=db.backref("user_products", lazy=True))
    product = db.relationship("Product", backref=db.backref("user_products", lazy=True))

    def __repr__(self):
        return f"<UserProduct {self.id}> - User: {self.user_id} - Product: {self.product_id}>"
