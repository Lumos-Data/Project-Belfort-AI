import yfinance as yf
from datetime import datetime
from models.product import Product
from models.product_price import ProductPrice
from extensions import db

# List of symbols you want to track
SYMBOLS = [
    "AAPL",
    "MSFT",  # …add as many as you like
]


def fetch_stock_data():
    """Fetch current stock prices and write both Product and ProductPrice records."""
    for symbol in SYMBOLS:
        try:
            stock = yf.Ticker(symbol)
            info = stock.info
            price = info.get("currentPrice") or info.get("regularMarketPrice")
            if price is None:
                continue

            # Upsert Product
            product = Product.query.filter_by(symbol=symbol).first()
            if not product:
                product = Product(
                    symbol=symbol,
                    company_name=info.get("longName", symbol),
                    current_price=price,
                    sector=info.get("sector", ""),
                    market_cap=info.get("marketCap", 0.0),
                    description=info.get("longBusinessSummary", ""),
                )
                db.session.add(product)
            else:
                product.current_price = price
                product.last_updated = datetime.utcnow()

            db.session.commit()

            # Record history
            history = ProductPrice(
                product_id=product.id,
                price=price,
                timestamp=datetime.utcnow(),
            )
            db.session.add(history)
            db.session.commit()

        except Exception:
            db.session.rollback()
