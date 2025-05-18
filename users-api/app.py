from flask import Flask
from flask_apscheduler import APScheduler
from flask_jwt_extended import JWTManager
from flask_sqlalchemy import SQLAlchemy
from controllers.auth_controller import auth_controller
from controllers.user_controller import user_controller
from controllers.product_controller import product_controller
from controllers.transaction_controller import transaction_controller
from services.product_service import fetch_stock_data
from config import Config
from flask_mail import Mail
from extensions import db
from flask_cors import CORS  # Add this import
from extensions import db
import os

app = Flask(__name__)
app.config.from_object(Config)

# Enable CORS
CORS(app, resources={r"/*": {"origins": "*"}})  # For development only

db.init_app(app)

jwt = JWTManager(app) 
mail = Mail(app)  

scheduler = APScheduler()

def initialize_scheduler(app):
    scheduler.init_app(app)
    scheduler.start()

def wrap_cron_func():
    with app.app_context():
        fetch_stock_data()

# Fetch Stock Updates (CRON Job)
def configure_jobs():
    scheduler.add_job(id='fetch_stock_data', func=wrap_cron_func, 
                     trigger='interval', seconds=app.config.get('FETCH_INTERVAL_STOCKS'),
                     misfire_grace_time=60)

app.register_blueprint(auth_controller, url_prefix='/auth')
app.register_blueprint(user_controller, url_prefix='/users')
app.register_blueprint(product_controller, url_prefix='/products')
app.register_blueprint(transaction_controller, url_prefix='/transactions')

if __name__ == '__main__':
     with app.app_context():

        # initialize_scheduler(app)
        configure_jobs()

        # Setup
        db.create_all()

        # Initial Run (update stocks DB)
        wrap_cron_func()
        
        print('Scheduler started. Initial data fetch completed.')
        app.run(debug=True)

        # add mock data
        sql_file_path = os.path.join(os.path.dirname(__file__), 'sql', 'mock.sql')
        with open(sql_file_path, 'r') as file:
            sql_statements = file.read()
        from sqlalchemy import text
        for statement in sql_statements.strip().split(';'):
            if statement.strip(): 
                db.session.execute(text(statement))
        db.session.commit()
