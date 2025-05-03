from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from services.user_service import get_user_profile

user_controller = Blueprint('user', __name__)

@user_controller.route('/me', methods=['GET'])
@jwt_required()
def profile():
    user_id = get_jwt_identity()
    profile = get_user_profile(user_id)
    
    if profile:
        return jsonify(profile), 200
    return jsonify({'message': 'User not found'}), 404
