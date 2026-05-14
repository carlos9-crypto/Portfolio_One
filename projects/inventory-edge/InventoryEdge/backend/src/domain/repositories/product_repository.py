from abc import ABC, abstractmethod
from typing import List, Optional
from domain.entities.product import Product
from domain.value_objects.product_id import ProductId


class ProductRepository(ABC):
    """
    Interfaz de repositorio para Product
    Define el contrato que debe cumplir cualquier implementación
    """
    
    @abstractmethod
    def add(self, product: Product) -> Product:
        """Agregar un nuevo producto"""
        pass
    
    @abstractmethod
    def get_by_id(self, product_id: ProductId) -> Optional[Product]:
        """Obtener producto por ID"""
        pass
    
    @abstractmethod
    def get_by_sku(self, sku: str) -> Optional[Product]:
        """Obtener producto por SKU"""
        pass
    
    @abstractmethod
    def get_all(self) -> List[Product]:
        """Obtener todos los productos"""
        pass
    
    @abstractmethod
    def update(self, product: Product) -> Product:
        """Actualizar producto"""
        pass
    
    @abstractmethod
    def delete(self, product_id: ProductId) -> bool:
        """Eliminar producto"""
        pass
    
    @abstractmethod
    def get_low_stock(self, threshold: int = 0) -> List[Product]:
        """Obtener productos con stock bajo"""
        pass