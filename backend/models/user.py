from extensions import db


class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(120), nullable=False)
    balance = db.Column(db.Float, default=10000.0)  # Initial balance set to 10,000
    confirmed = db.Column(db.Boolean, default=False)

    def __repr__(self):
        return f"<User {self.email}>"
