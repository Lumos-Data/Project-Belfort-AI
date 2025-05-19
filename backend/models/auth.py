"""
from flask_jwt_extended import create_access_token, create_refresh_token
from datetime import timedelta

def create_tokens(user_id):
    access_token = create_access_token(identity=user_id, fresh=True, expires_delta=timedelta(hours=1))
    refresh_token = create_refresh_token(identity=user_id)
    return access_token, refresh_token
"""
