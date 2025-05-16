from flask import Blueprint, jsonify, request
from datetime import datetime
from services.product_service import get_all_products, get_product_by_id

product_controller = Blueprint("product", __name__)


@product_controller.route("", methods=["GET"])
def get_products():
    sector = request.args.get("sector", None)
    print(sector)
    products = get_all_products(sector)
    return jsonify(products), 200


@product_controller.route("/<int:product_id>", methods=["GET"])
def get_product(product_id):
    # Parse query parameters
    from_date_str = request.args.get("from")
    to_date_str = request.args.get("to")
    step = request.args.get("step", "1d")  # Default to daily

    from_date = None
    to_date = None

    # Parse date strings if provided
    if from_date_str:
        try:
            from_date = datetime.fromisoformat(from_date_str.replace("Z", "+00:00"))
        except (ValueError, TypeError):
            return jsonify(
                {
                    "message": "Invalid from date format. Use ISO format (YYYY-MM-DDTHH:MM:SS)"
                }
            ), 400

    if to_date_str:
        try:
            to_date = datetime.fromisoformat(to_date_str.replace("Z", "+00:00"))
        except (ValueError, TypeError):
            return jsonify(
                {
                    "message": "Invalid to date format. Use ISO format (YYYY-MM-DDTHH:MM:SS)"
                }
            ), 400

    product = get_product_by_id(product_id, from_date, to_date, step)

    if product:
        return jsonify(product), 200
    return jsonify({"message": "Product not found"}), 404
