from flask import Blueprint, request, jsonify
from app.services.euler_service import solve_euler
import math

euler_bp = Blueprint("euler", __name__)

@euler_bp.route("/", methods=["POST"])
def euler():

    data = request.get_json()

    try:
        func_str = data["function"]
        x0 = float(data["x0"])
        y0 = float(data["y0"])
        h = float(data["h"])
        xn = float(data["xn"])

        def f(x, y):
            return eval(func_str, {"x": x, "y": y, "math": math})

        result, steps = solve_euler(f, x0, y0, h, xn)

        return jsonify({"result": result, "steps": steps})

    except Exception as e:
        return jsonify({"error": str(e)}), 400