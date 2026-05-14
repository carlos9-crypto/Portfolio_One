from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from infrastructure.database.session import get_db
from infrastructure.database.repository import SQLAlchemyProductRepository
from application.services.product_service import ProductService
from pydantic import ValidationError
from presentation.schemas.product import CreateProductSchema, UpdateStockSchema

bp = Blueprint('products', __name__)


def get_product_service():
    """Helper para obtener el servicio con la DB session"""
    # En una app real, esto se inyecta mejor, pero para empezar está bien así
    # Ojo: get_db es un generador en Flask-SQLAlchemy, aquí usamos nuestra versión custom
    from infrastructure.database.session import SessionLocal
    db = SessionLocal()
    repo = SQLAlchemyProductRepository(db)
    return ProductService(repo)


@bp.route('/', methods=['POST'])
def create_product():
    """POST /api/v1/products - Crear producto"""
    try:
        data = request.get_json()
        # Validación básica con Pydantic
        schema = CreateProductSchema(**data)
        
        service = get_product_service()
        product = service.create_product(
            sku=schema.sku,
            name=schema.name,
            price=schema.price,
            stock=schema.stock_quantity,
            reorder=schema.reorder_point
        )
        
        return jsonify(product.to_dict()), 201
        
    except ValidationError as e:
        return jsonify({"error": e.errors()}), 400
    except ValueError as e:
        return jsonify({"error": str(e)}), 400


@bp.route('/', methods=['GET'])
def list_products():
    """GET /api/v1/products - Listar todos"""
    service = get_product_service()
    products = service.list_products()
    return jsonify([p.to_dict() for p in products]), 200


@bp.route('/<product_id>', methods=['GET'])
def get_product(product_id):
    """GET /api/v1/products/<id> - Obtener uno"""
    service = get_product_service()
    product = service.get_product(product_id)
    
    if not product:
        return jsonify({"error": "Producto no encontrado"}), 404
        
    return jsonify(product.to_dict()), 200


@bp.route('/<product_id>/stock', methods=['PATCH'])
def update_stock(product_id):
    """PATCH /api/v1/products/<id>/stock - Actualizar stock"""
    try:
        data = request.get_json()
        schema = UpdateStockSchema(**data)
        
        service = get_product_service()
        result = service.update_stock(product_id, schema.quantity_change)
        
        return jsonify(result), 200
        
    except ValueError as e:
        return jsonify({"error": str(e)}), 404
    except ValidationError as e:
        return jsonify({"error": e.errors()}), 400


@bp.route('/alerts', methods=['GET'])
def get_low_stock_alerts():
    """GET /api/v1/products/alerts - Ver productos con stock bajo"""
    service = get_product_service()
    products = service.get_low_stock()
    return jsonify([p.to_dict() for p in products]), 200