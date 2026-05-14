"""
Entity: Product (Aggregate Root)
"""
from dataclasses import dataclass, field
from datetime import datetime
from typing import Optional
from uuid import uuid4

from domain.value_objects.product_id import ProductId
from domain.value_objects.sku import SKU


@dataclass
class Product:
    """
    Product Aggregate Root
    
    Invariants:
    - SKU must be unique
    - Stock cannot be negative
    - Price must be positive
    - Reorder point must be >= 0
    """
    
    id: ProductId
    sku: SKU
    name: str
    description: Optional[str]
    price: float
    stock_quantity: int
    reorder_point: int
    created_at: datetime = field(default_factory=datetime.utcnow)
    updated_at: datetime = field(default_factory=datetime.utcnow)
    
    def __post_init__(self):
        """Validar invariantes del dominio"""
        if self.price <= 0:
            raise ValueError("Price must be positive")
        if self.stock_quantity < 0:
            raise ValueError("Stock quantity cannot be negative")
        if self.reorder_point < 0:
            raise ValueError("Reorder point cannot be negative")
    
    @classmethod
    def create(
        cls,
        sku: str,
        name: str,
        price: float,
        stock_quantity: int = 0,
        reorder_point: int = 10,
        description: Optional[str] = None
    ) -> "Product":
        """Factory method para crear un nuevo producto"""
        return cls(
            id=ProductId(uuid4()),
            sku=SKU(sku),
            name=name,
            description=description,
            price=price,
            stock_quantity=stock_quantity,
            reorder_point=reorder_point
        )
    
    def update_stock(self, quantity: int) -> bool:
        """
        Actualizar cantidad de stock
        
        Args:
            quantity: Cantidad a agregar (positivo) o remover (negativo)
            
        Returns:
            True si el stock está por debajo del punto de reorden (necesita alerta)
            
        Raises:
            ValueError: Si el stock resultante sería negativo
        """
        new_stock = self.stock_quantity + quantity
        
        if new_stock < 0:
            raise ValueError(f"Cannot reduce stock below zero. Current: {self.stock_quantity}, Requested: {quantity}")
        
        self.stock_quantity = new_stock
        self.updated_at = datetime.utcnow()
        
        return self.needs_reorder()
    
    def needs_reorder(self) -> bool:
        """Verificar si el producto necesita reordenarse"""
        return self.stock_quantity <= self.reorder_point
    
    def update_price(self, new_price: float) -> None:
        """Actualizar precio del producto"""
        if new_price <= 0:
            raise ValueError("Price must be positive")
        
        self.price = new_price
        self.updated_at = datetime.utcnow()
    
    def update_reorder_point(self, new_point: int) -> None:
        """Actualizar punto de reorden"""
        if new_point < 0:
            raise ValueError("Reorder point cannot be negative")
        
        self.reorder_point = new_point
        self.updated_at = datetime.utcnow()
    
    def to_dict(self) -> dict:
        """Convertir a diccionario para serialización JSON"""
        return {
            "id": str(self.id.value),
            "sku": self.sku.value,
            "name": self.name,
            "price": self.price,
            "stock_quantity": self.stock_quantity,
            "reorder_point": self.reorder_point,
            "description": self.description,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
        }