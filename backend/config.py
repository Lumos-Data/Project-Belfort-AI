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
    SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL")
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    KC_SERVER_URL = os.getenv("KC_SERVER_URL")
    KC_REALM = os.getenv("KC_REALM")
    KC_CLIENT_ID = os.getenv("KC_CLIENT_ID")
    KC_CLIENT_SECRET = os.getenv("KC_CLIENT_SECRET")

    FETCH_INTERVAL_STOCKS = int(os.getenv("FETCH_INTERVAL_STOCKS", "300"))
