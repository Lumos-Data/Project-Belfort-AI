"""
from passlib.hash import pbkdf2_sha256
from models.user import db, User
from flask import jsonify
from flask_mail import Message
from config import Config
from flask_mail import Mail
from models.auth import create_tokens

mail = Mail()

def register_user(email, password):
    if User.query.filter_by(email=email).first():
        return jsonify({'message': 'User already exists'}), 400

    hashed_password = pbkdf2_sha256.hash(password)

    new_user = User(email=email, password=hashed_password)
    db.session.add(new_user)
    db.session.commit()

    send_confirmation_email(email)

    return jsonify({'message': 'User created successfully'}), 201

def login_user(email, password):
    user = User.query.filter_by(email=email).first()

    if user and pbkdf2_sha256.verify(password, user.password):
        access_token, refresh_token = create_tokens(str(user.id))
        return jsonify({
            'access_token': access_token,
            'refresh_token': refresh_token
        }), 200
    return jsonify({'message': 'Invalid credentials'}), 401

def send_confirmation_email(email):
    #msg = Message('Confirm your email', sender=Config.MAIL_USERNAME, recipients=[email])
    #msg.body = 'Please click on the link to confirm your email address.'
    #mail.send(msg)
    return True
"""
