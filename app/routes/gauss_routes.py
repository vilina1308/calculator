from flask import Blueprint, request, jsonify
from app.services.gauss_service import solve_gauss

gauss_bp = Blueprint("gauss", __name__)

@gauss_bp.route("/", methods=["POST"])
def gauss():
    data = request.get_json()

    matrix = data["matrix"]
    rhs = data["rhs"]

    solution = solve_gauss(matrix, rhs)

    if solution is None:
        return jsonify({"error": "Matrix cannot be solved"}), 400

    return jsonify({"solution": solution})