from extensions import db
from datetime import datetime


class ProductPrice(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    product_id = db.Column(db.Integer, db.ForeignKey("product.id"), nullable=False)
    price = db.Column(db.Float, nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)

    product = db.relationship("Product", backref=db.backref("price_history", lazy=True))

    def __repr__(self):
        return f"<ProductPrice {self.product_id}> - {self.price} at {self.timestamp}"
