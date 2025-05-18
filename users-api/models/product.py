from extensions import db
from datetime import datetime

class Product(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    symbol = db.Column(db.String(10), unique=True, nullable=False)
    company_name = db.Column(db.String(200), nullable=False)
    current_price = db.Column(db.Float, nullable=False)
    last_updated = db.Column(db.DateTime, default=datetime.utcnow)
    sector = db.Column(db.String(100))
    market_cap = db.Column(db.Float)
    description = db.Column(db.Text)
    
    def __repr__(self):
        return f'<Product {self.symbol}> - {self.company_name}'


class ProductPrice(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    product_id = db.Column(db.Integer, db.ForeignKey('product.id'), nullable=False)
    price = db.Column(db.Float, nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    
    product = db.relationship('Product', backref=db.backref('price_history', lazy=True))
    
    def __repr__(self):
        return f'<ProductPrice {self.product_id}> - {self.price} at {self.timestamp}'
    
    def get_product_price_by_day(product_id, target_date):
        """
        Fetches ProductPrice for a given product_id and date (ignores time).
        """
        return ProductPrice.query.filter(
            ProductPrice.product_id == product_id,
            db.func.date(ProductPrice.timestamp) == target_date
        ).all()
