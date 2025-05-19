# config.py
import os
from dotenv import load_dotenv
from pathlib import Path

# Explicitly load .env.root
dotenv_path = Path("/code/.env.root")
load_dotenv(dotenv_path=dotenv_path)

# DEBUG: print for validation
print("[config.py] Loaded from:", dotenv_path)
print("[config.py] DATABASE_URL =", os.getenv("DATABASE_URL"))


class Config:
    SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL", "sqlite:///db.sqlite3")
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_SECRET_KEY = os.environ.get("JWT_SECRET_KEY", "supersecretkey")
    MAIL_USERNAME = os.environ.get("MAIL_USERNAME")
    MAIL_PASSWORD = os.environ.get("MAIL_PASSWORD")
    MAIL_SERVER = "smtp.gmail.com"
    MAIL_PORT = 587
    MAIL_USE_TLS = True
    FEATURE_EMAIL = os.environ.get("FEATURE_EMAIL", False)
    FETCH_INTERVAL_STOCKS = os.environ.get("FETCH_INTERVAL_STOCKS", 300)

    KC_SERVER_URL = os.getenv("KC_SERVER_URL")
    KC_REALM = os.getenv("KC_REALM")
    KC_CLIENT_ID = os.getenv("KC_CLIENT_ID")
    KC_CLIENT_SECRET = os.getenv("KC_CLIENT_SECRET")

    FETCH_INTERVAL_STOCKS = int(os.getenv("FETCH_INTERVAL_STOCKS", "300"))
