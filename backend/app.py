from flask import Flask, jsonify
from flask_cors import CORS
from werkzeug.exceptions import HTTPException

from config import Config
from db import init_db
from routes.auth_routes import auth_bp
from routes.metrics_routes import metrics_bp
from routes.profile_routes import profile_bp
from routes.register_routes import register_bp

app = Flask(__name__)
app.config.from_object(Config)

# Permite que o frontend (React, outra porta) chame a API a partir do browser.
CORS(app, resources={r"/api/*": {"origins": Config.CORS_ORIGINS}})

app.register_blueprint(auth_bp)
app.register_blueprint(register_bp)
app.register_blueprint(profile_bp)
app.register_blueprint(metrics_bp)


@app.get("/api/health")
def health():
    return {"status": "ok", "sprint": "B"}, 200


@app.errorhandler(Exception)
def unexpected(e):
    if isinstance(e, HTTPException):  # 404, 405, 400... mantêm o código, com corpo {"erro"}
        return jsonify({"erro": e.description}), e.code
    app.logger.exception("Erro inesperado")
    return jsonify({"erro": "Erro interno do servidor."}), 500


init_db()

if __name__ == "__main__":
    app.run(debug=Config.DEBUG, port=5000)
