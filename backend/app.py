from flask import Flask
from flask_cors import CORS
from config import Config
from extensions import db, scheduler
from controllers.auth import auth_bp
from controllers.user import user_bp
from controllers.product import product_bp
from controllers.transaction import trans_bp
from services.product_service import fetch_stock_data


app = Flask(__name__)
app.config.from_object(Config)
CORS(
    app,
    resources={r"/*": {"origins": ["http://localhost:5173"]}},
    supports_credentials=True,
)
# Initialize extensions
db.init_app(app)
scheduler.init_app(app)

# Register Blueprints
app.register_blueprint(auth_bp, url_prefix="/auth")
app.register_blueprint(user_bp, url_prefix="/users")
app.register_blueprint(product_bp, url_prefix="/products")
app.register_blueprint(trans_bp, url_prefix="/transactions")

print("Loaded DB URI:", Config.SQLALCHEMY_DATABASE_URI)


# Schedule stock updates
@scheduler.task("interval", id="stock_fetch", seconds=Config.FETCH_INTERVAL_STOCKS)
def scheduled_fetch():
    with app.app_context():
        fetch_stock_data()


if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    scheduler.start()
    app.run(host="0.0.0.0", port=8000)
