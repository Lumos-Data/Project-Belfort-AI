from extensions import db


class User(db.Model):
    __tablename__ = "user"

    id = db.Column(db.String(36), primary_key=True)  # <-- as string
    email = db.Column(db.String(120), unique=True, nullable=False)
    name = db.Column(db.String(120))  # ✅ Add this
    balance = db.Column(db.Float, default=10000.0)
    confirmed = db.Column(db.Boolean, default=False)

    def __repr__(self):
        return f"<User {self.email}>"
