from typing import List, Optional
from sqlalchemy.orm import Session
from domain.entities.product import Product
from domain.value_objects.product_id import ProductId
from domain.repositories.product_repository import ProductRepository
from infrastructure.database.models import ProductModel
from domain.value_objects.sku import SKU


class SQLAlchemyProductRepository(ProductRepository):
    """
    Implementación de ProductRepository usando SQLAlchemy
    """
    
    def __init__(self, session: Session):
        self.session = session
    
    def add(self, product: Product) -> Product:
        """Agregar un nuevo producto a la base de datos"""
        db_product = ProductModel(
            id=product.id.value,
            sku=product.sku.value,
            name=product.name,
            description=product.description,
            price=product.price,
            stock_quantity=product.stock_quantity,
            reorder_point=product.reorder_point,
            created_at=product.created_at,
            updated_at=product.updated_at
        )
        
        self.session.add(db_product)
        self.session.commit()
        self.session.refresh(db_product)
        
        return product
    
    def get_by_id(self, product_id: ProductId) -> Optional[Product]:
        """Obtener producto por ID"""
        db_product = self.session.query(ProductModel).filter(
            ProductModel.id == product_id.value
        ).first()
        
        if not db_product:
            return None
        
        return self._to_domain(db_product)
    
    def get_by_sku(self, sku: str) -> Optional[Product]:
        """Obtener producto por SKU"""
        db_product = self.session.query(ProductModel).filter(
            ProductModel.sku == sku
        ).first()
        
        if not db_product:
            return None
        
        return self._to_domain(db_product)
    
    def get_all(self) -> List[Product]:
        """Obtener todos los productos"""
        db_products = self.session.query(ProductModel).all()
        return [self._to_domain(p) for p in db_products]
    
    def update(self, product: Product) -> Product:
        """Actualizar producto"""
        db_product = self.session.query(ProductModel).filter(
            ProductModel.id == product.id.value
        ).first()
        
        if not db_product:
            raise ValueError(f"Product with id {product.id} not found")
        
        db_product.sku = product.sku.value
        db_product.name = product.name
        db_product.description = product.description
        db_product.price = product.price
        db_product.stock_quantity = product.stock_quantity
        db_product.reorder_point = product.reorder_point
        db_product.updated_at = product.updated_at
        
        self.session.commit()
        self.session.refresh(db_product)
        
        return product
    
    def delete(self, product_id: ProductId) -> bool:
        """Eliminar producto"""
        db_product = self.session.query(ProductModel).filter(
            ProductModel.id == product_id.value
        ).first()
        
        if not db_product:
            return False
        
        self.session.delete(db_product)
        self.session.commit()
        return True
    
    def get_low_stock(self, threshold: int = 0) -> List[Product]:
        """Obtener productos con stock bajo"""
        db_products = self.session.query(ProductModel).filter(
            ProductModel.stock_quantity <= ProductModel.reorder_point + threshold
        ).all()
        
        return [self._to_domain(p) for p in db_products]
    
    def _to_domain(self, db_product: ProductModel) -> Product:
        """Convertir modelo de base de datos a entidad de dominio"""
        return Product(
            id=ProductId(db_product.id),
            sku=SKU(db_product.sku),
            name=db_product.name,
            description=db_product.description,
            price=db_product.price,
            stock_quantity=db_product.stock_quantity,
            reorder_point=db_product.reorder_point,
            created_at=db_product.created_at,
            updated_at=db_product.updated_at
        )