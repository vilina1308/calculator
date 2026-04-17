from flask import Flask, render_template

from app.routes.gauss_routes import gauss_bp
from app.routes.simpson_routes import simpson_bp
from app.routes.euler_routes import euler_bp

def create_app():
    app = Flask(__name__)

    app.register_blueprint(gauss_bp, url_prefix="/api/gauss")
    app.register_blueprint(simpson_bp, url_prefix="/api/simpson")
    app.register_blueprint(euler_bp, url_prefix="/api/euler")

    @app.route("/")
    def home():
        return render_template("index.html")

    return app