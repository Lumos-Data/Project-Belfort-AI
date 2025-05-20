import yfinance as yf
from datetime import datetime, timedelta
from models.product import Product, ProductPrice
from extensions import db
import time
import random
import finnhub

finnhub_client = finnhub.Client(api_key="d0m4gvpr01qpni32i070d0m4gvpr01qpni32i07g")


STOCK_SYMBOLS = [
    "AAPL",
    "MSFT",
    "GOOGL",
    "AMZN",
    "META",
    "TSLA",
    "NVDA",
    "INTC",
    "AMD",
]


def get_info(symbol: str) -> dict:
    """
    Fetches price + profile from Finnhub and shapes it like yf.Ticker.info,
    so your existing Product/DB logic stays unchanged.
    """
    # 1) Current quote
    q = finnhub_client.quote(symbol)
    # 2) Company profile
    p = finnhub_client.company_profile2(symbol=symbol)

    return {
        "currentPrice": q.get("c", 0.0),
        "longName": p.get("name", symbol),
        "shortName": p.get("ticker", symbol),
        "sector": p.get("finnhubIndustry", ""),
        "marketCap": p.get("marketCapitalization", 0.0),
        # Finnhub free tier has no summary
        "longBusinessSummary": "",
    }


def fetch_stock_data():
    """[CRON] Fetch current prices & company info from Yahoo Finance."""
    for symbol in STOCK_SYMBOLS:
        try:
            info = get_info(symbol)  # ⬅️ one-liner swap
            time.sleep(5.0)

            product = Product.query.filter_by(symbol=symbol).first()

            if not product:
                product = Product(
                    symbol=symbol,
                    company_name=info.get("longName", info.get("shortName", symbol)),
                    current_price=info.get("currentPrice", 0.0),
                    sector=info.get("sector", ""),
                    market_cap=info.get("marketCap", 0.0),
                    description=info.get("longBusinessSummary", ""),
                )
                db.session.add(product)
            else:
                product.company_name = info.get(
                    "longName", info.get("shortName", symbol)
                )
                product.current_price = info.get("currentPrice", 0.0)
                product.sector = info.get("sector", "")
                product.market_cap = info.get("marketCap", 0.0)
                product.description = info.get("longBusinessSummary", "")
                product.last_updated = datetime.utcnow()

            db.session.commit()

            # price history
            db.session.add(
                ProductPrice(
                    product_id=product.id,
                    price=info.get("currentPrice", 0.0),
                    timestamp=datetime.utcnow(),
                )
            )
            db.session.commit()

            print(f"Updated {symbol}: {product.current_price}")

        except Exception as e:
            print(f"Error fetching data for {symbol}: {e}")
            db.session.rollback()


def get_all_products(sector=None):
    """Get all products with their current price and company info"""
    query = Product.query.filter(
        Product.sector == sector,
    ).order_by(Product.symbol)

    products = Product.query.all() if sector == None else query.all()

    result = []
    for product in products:
        result.append(
            {
                "id": product.id,
                "symbol": product.symbol,
                "company_name": product.company_name,
                "current_price": product.current_price,
                "last_updated": product.last_updated.isoformat()
                if product.last_updated
                else None,
                "sector": product.sector,
                "market_cap": product.market_cap,
                "description": product.description,
            }
        )

    return result


def get_product_by_id(product_id, from_date=None, to_date=None, step="1d"):
    """Get product by ID with historical price data"""
    product = Product.query.get(product_id)

    if not product:
        return None

    if not from_date:
        from_date = datetime.utcnow() - timedelta(days=30)
    if not to_date:
        to_date = datetime.utcnow()

    query = ProductPrice.query.filter(
        ProductPrice.product_id == product_id,
        ProductPrice.timestamp >= from_date,
        ProductPrice.timestamp <= to_date,
    ).order_by(ProductPrice.timestamp)

    price_history = []

    # @TODO improve
    if step == "1d":
        history = query.all()
        for entry in history:
            price_history.append(
                {"price": entry.price, "timestamp": entry.timestamp.isoformat()}
            )
    else:
        prev_date = None
        for entry in query.all():
            curr_date = entry.timestamp.date()
            if prev_date is None or curr_date != prev_date:
                price_history.append(
                    {"price": entry.price, "timestamp": entry.timestamp.isoformat()}
                )
                prev_date = curr_date

    return {
        "id": product.id,
        "symbol": product.symbol,
        "company_name": product.company_name,
        "current_price": product.current_price,
        "last_updated": product.last_updated.isoformat()
        if product.last_updated
        else None,
        "sector": product.sector,
        "market_cap": product.market_cap,
        "description": product.description,
        "history": price_history,
    }
