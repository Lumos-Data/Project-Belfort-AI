from models.user import User
from extensions import db


def get_user_profile(user_id):
    user = db.session.get(User, user_id)
    if user:
        return {"email": user.email, "balance": user.balance}
    return None


# services/user_service.py


def create_user_if_not_exists(user_id, email, name):
    user = db.session.query(User).filter_by(id=user_id).first()
    if not user:
        user = User(
            id=user_id,
            email=email,
            name=name or "",
        )
        db.session.add(user)
        db.session.commit()
