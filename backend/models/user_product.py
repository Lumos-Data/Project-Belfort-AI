from extensions import db
from datetime import datetime


# Store financial products (i.e. stocks) the user holds and model their price (increase)
class UserProduct(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
    product_id = db.Column(db.Integer, db.ForeignKey("product.id"), nullable=False)
    purchase_price = db.Column(db.Float, nullable=False)
    purchase_date = db.Column(db.DateTime, default=datetime.utcnow)

    user = db.relationship("User", backref=db.backref("user_products", lazy=True))
    product = db.relationship("Product", backref=db.backref("user_products", lazy=True))

    def __repr__(self):
        return f"<UserProduct {self.id}> - User: {self.user_id} - Product: {self.product_id}"
