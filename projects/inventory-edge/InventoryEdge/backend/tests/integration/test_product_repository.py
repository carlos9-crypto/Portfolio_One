"""
Tests de integración para ProductRepository
"""
import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from infrastructure.database.models import Base
from infrastructure.database.repository import SQLAlchemyProductRepository
from domain.entities.product import Product


# Base de datos de prueba en memoria (SQLite)
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False}
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


@pytest.fixture(scope="function")
def db_session():
    """Fixture para crear base de datos de prueba"""
    Base.metadata.create_all(bind=engine)
    session = TestingSessionLocal()
    yield session
    session.close()
    Base.metadata.drop_all(bind=engine)


@pytest.fixture
def repository(db_session):
    """Fixture para crear repositorio"""
    return SQLAlchemyProductRepository(session=db_session)


class TestProductRepository:
    """Tests para SQLAlchemyProductRepository"""
    
    def test_add_product(self, repository):
        """Debe agregar un producto"""
        product = Product.create(
            sku="TEST-100",
            name="Producto Test",
            price=99.99,
            stock_quantity=50
        )
        
        result = repository.add(product)
        
        assert result.sku.value == "TEST-100"
        assert result.name == "Producto Test"
    
    def test_get_by_id(self, repository):
        """Debe obtener producto por ID"""
        product = Product.create(
            sku="TEST-101",
            name="Producto Get",
            price=50.00
        )
        repository.add(product)
        
        retrieved = repository.get_by_id(product.id)
        
        assert retrieved is not None
        assert retrieved.id.value == product.id.value
        assert retrieved.name == "Producto Get"
    
    def test_get_by_sku(self, repository):
        """Debe obtener producto por SKU"""
        product = Product.create(
            sku="TEST-102",
            name="Producto SKU",
            price=75.00
        )
        repository.add(product)
        
        retrieved = repository.get_by_sku("TEST-102")
        
        assert retrieved is not None
        assert retrieved.sku.value == "TEST-102"
    
    def test_get_all(self, repository):
        """Debe obtener todos los productos"""
        repository.add(Product.create(sku="TEST-103", name="Prod 1", price=10.00))
        repository.add(Product.create(sku="TEST-104", name="Prod 2", price=20.00))
        
        products = repository.get_all()
        
        assert len(products) >= 2
    
    def test_update_product(self, repository):
        """Debe actualizar producto"""
        product = Product.create(
            sku="TEST-105",
            name="Producto Update",
            price=100.00
        )
        repository.add(product)
        
        product.update_price(150.00)
        updated = repository.update(product)
        
        assert updated.price == 150.00
    
    def test_delete_product(self, repository):
        """Debe eliminar producto"""
        product = Product.create(
            sku="TEST-106",
            name="Producto Delete",
            price=30.00
        )
        repository.add(product)
        
        result = repository.delete(product.id)
        
        assert result is True
        assert repository.get_by_id(product.id) is None
    
    def test_get_low_stock(self, repository):
        """Debe obtener productos con stock bajo"""
        repository.add(Product.create(
            sku="TEST-107",
            name="Low Stock",
            price=40.00,
            stock_quantity=5,
            reorder_point=10
        ))
        
        low_stock = repository.get_low_stock()
        
        assert len(low_stock) >= 1
        assert low_stock[0].sku.value == "TEST-107"