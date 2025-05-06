from flask import Flask
from flask_jwt_extended import JWTManager
from flask_sqlalchemy import SQLAlchemy
from controllers.auth_controller import auth_controller
from controllers.user_controller import user_controller
from config import Config
from flask_mail import Mail
from extensions import db
from flask_cors import CORS  # Add this import

app = Flask(__name__)
app.config.from_object(Config)

# Enable CORS
CORS(app, resources={r"/*": {"origins": "*"}})  # For development only

db.init_app(app)

jwt = JWTManager(app) 
mail = Mail(app)  


app.register_blueprint(auth_controller, url_prefix='/auth')
app.register_blueprint(user_controller, url_prefix='/users')

with app.app_context():  
    db.create_all()

if __name__ == '__main__':
    app.run(debug=True)

