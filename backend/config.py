import os


class Config:
    SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL")
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # Keycloak OIDC settings
    KC_SERVER_URL = os.getenv("KC_SERVER_URL")  # e.g. http://keycloak:8080/auth
    KC_REALM = os.getenv("KC_REALM")  # belfort-agent
    KC_CLIENT_ID = os.getenv("KC_CLIENT_ID")  # backend
    KC_CLIENT_SECRET = os.getenv("KC_CLIENT_SECRET")

    # Scheduler interval seconds
    FETCH_INTERVAL_STOCKS = int(os.getenv("FETCH_INTERVAL_STOCKS", 300))
