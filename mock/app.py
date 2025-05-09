from flask import Flask, jsonify, request
import json
from datetime import datetime, timedelta
import random
import uuid
import os
from flask_cors import CORS


app = Flask(__name__)
CORS(
    app,
    resources={r"/*": {"origins": "http://localhost:5173"}},
    supports_credentials=True,
    allow_headers=["Content-Type", "Authorization"],
    methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
)
data_dir = os.path.join(os.path.dirname(__file__), "data")
os.makedirs(data_dir, exist_ok=True)


# Initialize data files if they don't exist
def init_data_files():
    files = {
        "users.json": [
            {
                "id": "user1",
                "email": "user@example.com",
                "name": "Demo User",
                "password_hash": "hashed_password123",  # In a real app, this would be properly hashed
            }
        ],
        "products.json": [
            {
                "id": "AAPL",
                "type": "STOCK",
                "name": "Apple Inc.",
                "issuer": "Apple",
                "industry": "Technology",
                "currentPrice": 175.23,
            },
            {
                "id": "MSFT",
                "type": "STOCK",
                "name": "Microsoft Corporation",
                "issuer": "Microsoft",
                "industry": "Technology",
                "currentPrice": 339.72,
            },
            {
                "id": "AMZN",
                "type": "STOCK",
                "name": "Amazon.com Inc.",
                "issuer": "Amazon",
                "industry": "E-commerce",
                "currentPrice": 177.23,
            },
            {
                "id": "GOOGL",
                "type": "STOCK",
                "name": "Alphabet Inc.",
                "issuer": "Alphabet",
                "industry": "Technology",
                "currentPrice": 155.89,
            },
            {
                "id": "VTI",
                "type": "ETF",
                "name": "Vanguard Total Stock Market ETF",
                "issuer": "Vanguard",
                "industry": "Broad Market",
                "currentPrice": 245.67,
            },
        ],
        "transactions.json": [],
        "balances.json": {"user1": {"cash": 10000.00, "investments": []}},
    }

    for filename, data in files.items():
        file_path = os.path.join(data_dir, filename)
        if not os.path.exists(file_path):
            with open(file_path, "w") as f:
                json.dump(data, f, indent=2)


init_data_files()


# Helper functions to read and write data
def read_data(filename):
    file_path = os.path.join(data_dir, filename)
    with open(file_path, "r") as f:
        return json.load(f)


def write_data(filename, data):
    file_path = os.path.join(data_dir, filename)
    with open(file_path, "w") as f:
        json.dump(data, f, indent=2)


# Generate price timeline data
def generate_timeline(days=30):
    today = datetime.now()
    timeline = []

    current_price = random.uniform(100, 300)

    for i in range(days):
        date = today - timedelta(days=days - i - 1)
        # Random price fluctuation between -3% and +3%
        price_change = random.uniform(-0.03, 0.03)
        current_price *= 1 + price_change

        timeline.append(
            {"date": date.strftime("%Y-%m-%d"), "price": round(current_price, 2)}
        )

    return timeline


@app.before_request
def log_request():
    print(f"\n--- INCOMING REQUEST ---")
    print(f"METHOD: {request.method}")
    print(f"PATH: {request.path}")
    print(f"HEADERS:\n{dict(request.headers)}")
    print(f"BODY:\n{request.get_data(as_text=True)}")
    print(f"------------------------\n")


# Authentication routes
@app.route("/auth/register", methods=["POST"])
def register():
    data = request.json
    users = read_data("users.json")

    # Check if email already exists
    for user in users:
        if user["email"] == data["email"]:
            return jsonify({"error": "Email already registered"}), 400

    # Create new user
    new_user = {
        "id": str(uuid.uuid4()),
        "email": data["email"],
        "name": data["name"],
        "password_hash": data["password"],  # In a real app, this would be hashed
    }

    users.append(new_user)
    write_data("users.json", users)

    # Initialize balance for new user
    balances = read_data("balances.json")
    balances[new_user["id"]] = {"cash": 10000.00, "investments": []}
    write_data("balances.json", balances)

    return jsonify({"message": "User registered successfully"}), 201


@app.route("/auth/login", methods=["POST"])
def login():
    data = request.json
    users = read_data("users.json")

    for user in users:
        if user["email"] == data["email"] and user["password_hash"] == data["password"]:
            return jsonify(
                {
                    "access_token": f"mock_token_{user['id']}",
                    "refresh_token": f"mock_refresh_{user['id']}",
                }
            ), 200

    return jsonify({"error": "Invalid credentials"}), 401


@app.route("/users/me", methods=["GET"])
def get_user_profile():
    # In a real app, decode token to get user ID
    auth_header = request.headers.get("Authorization", "")
    token = auth_header.replace("Bearer mock_token_", "").strip()
    user_id = token or "user1"  # fallback for mock mode

    users = read_data("users.json")
    user = next((u for u in users if u["id"] == user_id), None)

    if not user:
        return jsonify({"error": "User not found"}), 404

    return jsonify(
        {"id": user["id"], "email": user["email"], "name": user["name"]}
    ), 200


# Transaction routes
@app.route("/transactions/buy", methods=["POST"])
def buy_transaction():
    data = request.json
    # In a real app, you would extract user ID from auth token
    user_id = "user1"  # For mock purposes using fixed user

    product_id = data["product_id"]
    quantity = int(data["nrOfItems"])

    # Get product details
    products = read_data("products.json")
    product = next((p for p in products if p["id"] == product_id), None)

    if not product:
        return jsonify({"error": "Product not found"}), 404

    # Calculate transaction amount
    amount = product["currentPrice"] * quantity

    # Update user balance
    balances = read_data("balances.json")
    if user_id not in balances:
        return jsonify({"error": "User balance not found"}), 404

    user_balance = balances[user_id]

    if user_balance["cash"] < amount:
        return jsonify({"error": "Insufficient funds"}), 400

    old_cash = user_balance["cash"]
    user_balance["cash"] -= amount

    # Update user investments
    investment = next(
        (i for i in user_balance["investments"] if i["product_id"] == product_id), None
    )

    if investment:
        # Update existing investment
        investment["quantity"] += quantity
    else:
        # Add new investment
        user_balance["investments"].append(
            {
                "product_id": product_id,
                "quantity": quantity,
                "purchase_price": product["currentPrice"],
            }
        )

    write_data("balances.json", balances)

    # Record transaction
    transactions = read_data("transactions.json")
    transactions.append(
        {
            "id": str(uuid.uuid4()),
            "user_id": user_id,
            "type": "BUY",
            "product_id": product_id,
            "quantity": quantity,
            "price": product["currentPrice"],
            "amount": amount,
            "timestamp": datetime.now().isoformat(),
        }
    )
    write_data("transactions.json", transactions)

    return jsonify(
        {"old_cash_amount": old_cash, "new_cash_amount": user_balance["cash"]}
    ), 201


@app.route("/transactions/sell", methods=["POST"])
def sell_transaction():
    data = request.json
    # In a real app, you would extract user ID from auth token
    user_id = "user1"  # For mock purposes using fixed user

    product_id = data["product_id"]
    quantity = int(data["quantity"])

    # Get product details
    products = read_data("products.json")
    product = next((p for p in products if p["id"] == product_id), None)

    if not product:
        return jsonify({"error": "Product not found"}), 404

    # Update user balance
    balances = read_data("balances.json")
    if user_id not in balances:
        return jsonify({"error": "User balance not found"}), 404

    user_balance = balances[user_id]

    # Check if user owns the product
    investment = next(
        (i for i in user_balance["investments"] if i["product_id"] == product_id), None
    )

    if not investment or investment["quantity"] < quantity:
        return jsonify({"error": "Insufficient quantity to sell"}), 400

    # Calculate transaction amount
    amount = product["currentPrice"] * quantity

    old_cash = user_balance["cash"]
    user_balance["cash"] += amount

    # Update user investments
    investment["quantity"] -= quantity

    # Remove investment if quantity is 0
    if investment["quantity"] == 0:
        user_balance["investments"] = [
            i for i in user_balance["investments"] if i["product_id"] != product_id
        ]

    write_data("balances.json", balances)

    # Record transaction
    transactions = read_data("transactions.json")
    transactions.append(
        {
            "id": str(uuid.uuid4()),
            "user_id": user_id,
            "type": "SELL",
            "product_id": product_id,
            "quantity": quantity,
            "price": product["currentPrice"],
            "amount": amount,
            "timestamp": datetime.now().isoformat(),
        }
    )
    write_data("transactions.json", transactions)

    return jsonify(
        {"old_cash_amount": old_cash, "new_cash_amount": user_balance["cash"]}
    ), 201


@app.route("/transactions", methods=["GET"])
def get_transactions():
    # In a real app, you would extract user ID from auth token
    user_id = "user1"  # For mock purposes using fixed user

    transactions = read_data("transactions.json")
    user_transactions = [t for t in transactions if t["user_id"] == user_id]

    return jsonify(user_transactions), 200


# Product routes
@app.route("/products", methods=["GET"])
def get_products():
    products = read_data("products.json")
    return jsonify(products), 200


@app.route("/products/<product_id>", methods=["GET"])
def get_product(product_id):
    timeline = request.args.get("timeline", "false").lower() == "true"

    products = read_data("products.json")
    product = next((p for p in products if p["id"] == product_id), None)

    if not product:
        return jsonify({"error": "Product not found"}), 404

    response = product.copy()

    if timeline:
        response["timeline"] = generate_timeline(30)

    return jsonify(response), 200


# Balance routes
@app.route("/balance", methods=["GET"])
def get_balance():
    # In a real app, you would extract user ID from auth token
    user_id = "user1"  # For mock purposes using fixed user

    balances = read_data("balances.json")
    if user_id not in balances:
        return jsonify({"error": "User balance not found"}), 404

    user_balance = balances[user_id]

    # Calculate current value of investments
    products = read_data("products.json")
    investments = []

    for investment in user_balance["investments"]:
        product = next(
            (p for p in products if p["id"] == investment["product_id"]), None
        )
        if product:
            investments.append(
                {
                    "product_id": investment["product_id"],
                    "name": product["name"],
                    "quantity": investment["quantity"],
                    "purchase_price": investment["purchase_price"],
                    "current_price": product["currentPrice"],
                    "current_value": product["currentPrice"] * investment["quantity"],
                }
            )

    return jsonify(
        {"cash_amount": user_balance["cash"], "invested_amount": investments}
    ), 200


@app.route("/balance/withdraw", methods=["POST"])
def withdraw_balance():
    data = request.json
    # In a real app, you would extract user ID from auth token
    user_id = "user1"  # For mock purposes using fixed user

    iban = data["IBAN"]
    bic = data["BIC"]
    amount = data.get("amount", 1000)  # Default to 1000 if not specified

    # Update user balance
    balances = read_data("balances.json")
    if user_id not in balances:
        return jsonify({"error": "User balance not found"}), 404

    user_balance = balances[user_id]

    if user_balance["cash"] < amount:
        return jsonify({"error": "Insufficient funds"}), 400

    user_balance["cash"] -= amount
    write_data("balances.json", balances)

    return jsonify(
        {
            "message": f"Withdrawal of ${amount} successfully initiated to {iban}",
            "remaining_balance": user_balance["cash"],
        }
    ), 200


# Add route for market news
@app.route("/market/news", methods=["GET"])
def get_market_news():
    news = [
        {
            "id": "news1",
            "title": "Tech Stocks Surge on AI Developments",
            "description": "Major tech companies see stock prices rise as new AI breakthroughs are announced.",
            "date": (datetime.now() - timedelta(days=1)).strftime("%Y-%m-%d"),
            "source": "Financial Times",
        },
        {
            "id": "news2",
            "title": "Fed Signals Interest Rate Adjustment",
            "description": "Federal Reserve hints at potential rate changes in response to inflation data.",
            "date": (datetime.now() - timedelta(days=2)).strftime("%Y-%m-%d"),
            "source": "Wall Street Journal",
        },
        {
            "id": "news3",
            "title": "Global Markets React to Trade Agreements",
            "description": "Markets show positive movement following new international trade agreements.",
            "date": (datetime.now() - timedelta(days=3)).strftime("%Y-%m-%d"),
            "source": "Bloomberg",
        },
        {
            "id": "news4",
            "title": "Renewable Energy Sector Sees Growth",
            "description": "Stocks in the renewable energy sector outperforming market expectations.",
            "date": (datetime.now() - timedelta(days=4)).strftime("%Y-%m-%d"),
            "source": "Reuters",
        },
        {
            "id": "news5",
            "title": "Startup IPO Exceeds Expectations",
            "description": "Tech startup's IPO raises 30% more than anticipated, signaling strong investor confidence.",
            "date": (datetime.now() - timedelta(days=5)).strftime("%Y-%m-%d"),
            "source": "CNBC",
        },
    ]

    return jsonify(news), 200


if __name__ == "__main__":
    # bind to all interfaces on port 8000
    app.run(host="0.0.0.0", port=8000, debug=True)
