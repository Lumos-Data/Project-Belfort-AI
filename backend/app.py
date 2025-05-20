from flask import Flask, request
from flask_apscheduler import APScheduler
from flask_jwt_extended import JWTManager
from flask_sqlalchemy import SQLAlchemy
from flask_mail import Mail
from flask_cors import CORS

from config import Config
from extensions import db
from controllers.auth import auth_bp
from controllers.user import user_bp
from controllers.product import product_bp
from controllers.transaction import transaction_bp
from services.product_service import fetch_stock_data
from controllers.agent import agent_controller  # <-- make sure import is correct


from sqlalchemy import text
import os

app = Flask(__name__)
app.config.from_object(Config)

# ✅ Extensions
CORS(
    app,
    resources={r"/*": {"origins": ["http://localhost:5173"]}},
    supports_credentials=True,
)
db.init_app(app)
jwt = JWTManager(app)
mail = Mail(app)


@app.before_request
def inject_token_into_env():
    auth_header = request.headers.get("Authorization")
    if auth_header:
        os.environ["FORWARD_AUTH_HEADER"] = auth_header


@app.before_request
def trace_request():
    print(f"🛰️UHU  {request.method} {request.path}")
    print(f"🔐UHU  Auth header: {request.headers.get('Authorization')}")


# ✅ Register Blueprints early
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(user_bp, url_prefix="/api/users")
app.register_blueprint(product_bp, url_prefix="/api/products")
app.register_blueprint(transaction_bp, url_prefix="/api/transactions")
app.register_blueprint(agent_controller, url_prefix="/api")


# ✅ Optional scheduler
scheduler = APScheduler()


def initialize_scheduler(app):
    scheduler.init_app(app)
    scheduler.start()


def wrap_cron_func():
    with app.app_context():
        fetch_stock_data()


def configure_jobs():
    scheduler.add_job(
        id="fetch_stock_data",
        func=wrap_cron_func,
        trigger="interval",
        seconds=app.config.get("FETCH_INTERVAL_STOCKS", 30),
        misfire_grace_time=60,
    )


# ✅ Entrypoint
if __name__ == "__main__":
    with app.app_context():
        # 🔄 Setup DB and mock data before anything else
        db.create_all()

        # ✅ Add mock data if needed

        # ⚙️ Start scheduler + cron tasks
        configure_jobs()

        # ✅ Optional: print route map for debug
        print("\n✅ Registered Routes:")
        for rule in app.url_map.iter_rules():
            print(f" - {rule}")

        # 🏃 Run
        app.run(host="0.0.0.0", port=8000)


"""        sql_file_path = os.path.join(os.path.dirname(__file__), "sql", "mock.sql")
        if os.path.exists(sql_file_path):
            with open(sql_file_path, "r") as file:
                sql_statements = file.read()
            for statement in sql_statements.strip().split(";"):
                if statement.strip():
                    db.session.execute(text(statement))
            db.session.commit()"""
