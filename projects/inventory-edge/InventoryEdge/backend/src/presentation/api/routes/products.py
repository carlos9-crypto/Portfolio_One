from flask import Blueprint, request, jsonify
from infrastructure.database.session import SessionLocal
from infrastructure.database.repository import SQLAlchemyProductRepository
from application.services.product_service import ProductService
from pydantic import ValidationError
from presentation.schemas.product import CreateProductSchema, UpdateStockSchema

bp = Blueprint('products', __name__)

def get_product_service():
    db = SessionLocal()
    repo = SQLAlchemyProductRepository(db)
    return ProductService(repo)

@bp.route('/', methods=['POST'])
def create_product():
    try:
        data = request.get_json()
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
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@bp.route('/', methods=['GET'])
def list_products():
    service = get_product_service()
    products = service.list_products()
    return jsonify([p.to_dict() for p in products]), 200

@bp.route('/<product_id>', methods=['GET'])
def get_product(product_id):
    service = get_product_service()
    product = service.get_product(product_id)
    if not product:
        return jsonify({"error": "Producto no encontrado"}), 404
    return jsonify(product.to_dict()), 200

@bp.route('/<product_id>/stock', methods=['PATCH'])
def update_stock(product_id):
    try:
        data = request.get_json()
        schema = UpdateStockSchema(**data)
        service = get_product_service()
        result = service.update_stock(product_id, schema.quantity_change)
        return jsonify(result), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 404
    except ValidationError as e:
        return jsonify({"error": str(e)}), 400

@bp.route('/alerts', methods=['GET'])
def get_low_stock_alerts():
    service = get_product_service()
    products = service.get_low_stock()
    return jsonify([p.to_dict() for p in products]), 200


@bp.route('/<product_id>', methods=['PUT'])
def update_product(product_id):
    """PUT /api/v1/products/<id> - Actualizar producto completo"""
    try:
        data = request.get_json()
        service = get_product_service()
        
        # Obtener producto actual
        product = service.get_product(product_id)
        if not product:
            return jsonify({"error": "Producto no encontrado"}), 404
        
        # Actualizar campos
        product.name = data.get('name', product.name)
        product.sku = data.get('sku', product.sku)
        product.price = data.get('price', product.price)
        product.stock_quantity = data.get('stock_quantity', product.stock_quantity)
        product.reorder_point = data.get('reorder_point', product.reorder_point)
        product.description = data.get('description', product.description)
        
        # Guardar cambios
        service.repository.update(product)
        
        # ✅ IMPORTANTE: Usar to_dict() para evitar referencias circulares
        return jsonify(product.to_dict()), 200
        
    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        return jsonify({"error": str(e)}), 500