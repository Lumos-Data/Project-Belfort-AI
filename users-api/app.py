from flask import Flask
from flask_jwt_extended import JWTManager
from flask_sqlalchemy import SQLAlchemy
from controllers.auth_controller import auth_controller
from controllers.user_controller import user_controller
from config import Config
from flask_mail import Mail
from extensions import db

app = Flask(__name__)
app.config.from_object(Config)

db.init_app(app)

jwt = JWTManager(app) 
mail = Mail(app)  


app.register_blueprint(auth_controller, url_prefix='/auth')
app.register_blueprint(user_controller, url_prefix='/users')

with app.app_context():  
    db.create_all()

if __name__ == '__main__':
    app.run(debug=True)

