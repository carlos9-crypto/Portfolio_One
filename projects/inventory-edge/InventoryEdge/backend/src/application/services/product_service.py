from typing import List, Optional
from domain.entities.product import Product
from domain.value_objects.product_id import ProductId
from domain.repositories.product_repository import ProductRepository
from domain.events.stock_below_threshold import StockBelowThresholdEvent
from uuid import UUID  # ← Agregar esto

class ProductService:
    def __init__(self, repository: ProductRepository):
        self.repository = repository
    
    def create_product(self, sku: str, name: str, price: float, stock: int = 0, reorder: int = 10) -> Product:
        product = Product.create(
            sku=sku,
            name=name,
            price=price,
            stock_quantity=stock,
            reorder_point=reorder
        )
        return self.repository.add(product)
    
    def get_product(self, product_id: str) -> Optional[Product]:
        """Caso de uso: Obtener Producto"""
        # Convertir string a UUID
        uuid_id = UUID(product_id)
        return self.repository.get_by_id(ProductId(uuid_id))
    
    def list_products(self) -> List[Product]:
        """Caso de uso: Listar Productos"""
        return self.repository.get_all()
    
    def update_stock(self, product_id: str, quantity_change: int) -> dict:
        """
        Caso de uso: Actualizar Stock
        """
        # Convertir string a UUID
        uuid_id = UUID(product_id)
        product = self.repository.get_by_id(ProductId(uuid_id))
        
        if not product:
            raise ValueError("Producto no encontrado")
        
        needs_alert = product.update_stock(quantity_change)
        self.repository.update(product)
        
        result = {"product": product.to_dict(), "alert_triggered": needs_alert}
        
        if needs_alert:
            event = StockBelowThresholdEvent(
                product_id=str(product.id.value),
                product_name=product.name,
                sku=product.sku.value,
                current_stock=product.stock_quantity,
                reorder_point=product.reorder_point
            )
            result["alert_event"] = event.to_dict()
            
        return result

    def get_low_stock(self) -> List[Product]:
        """Caso de uso: Obtener alertas de stock bajo"""
        return self.repository.get_low_stock()