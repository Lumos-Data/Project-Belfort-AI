from models.user import User

def get_user_profile(user_id):
    user = User.query.get(user_id)
    if user:
        return {
            'email': user.email,
            'balance': user.balance
        }
    return None
