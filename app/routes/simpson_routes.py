from flask import Blueprint, request, jsonify
from app.services.simpson_service import solve_simpson
import math

simpson_bp = Blueprint("simpson", __name__)

@simpson_bp.route("/", methods=["POST"])
def simpson():

    data = request.get_json()

    try:
        func_str = data["function"]
        a = float(data["a"])
        b = float(data["b"])
        n = int(data["n"])

        if n % 2 != 0:
            return jsonify({"error": "n must be even"}), 400

        def f(x):
            return eval(func_str, {"x": x, "math": math})

        result = solve_simpson(f, a, b, n)

        return jsonify({"result": result})

    except Exception as e:
        return jsonify({"error": str(e)}), 400