from flask import Flask, jsonify
from flask_cors import CORS
from infrastructure.config.settings import settings
from infrastructure.database.session import init_db  # ← Agregar esto
from presentation.api.routes.products import bp as products_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(settings)
    CORS(app)
    
    # Inicializar base de datos creando las tablas
    init_db()  # ← Agregar esto
    
    app.register_blueprint(products_bp, url_prefix='/api/v1/products')
    
    @app.route('/api/health')
    def health_check():
        return jsonify({"status": "ok"})
    
    return app

if __name__ == '__main__':
    app = create_app()
    print("🚀 Starting InventoryEdge API...")
    app.run(debug=True, port=5000)