"""
Tests simples para Product
"""
import pytest
from domain.entities.product import Product


def test_create_product_success():
    """Debe crear un producto exitosamente"""
    product = Product.create(
        sku="TEST-001",
        name="Producto Test",
        price=99.99,
        stock_quantity=100
    )
    
    assert product.sku.value == "TEST-001"
    assert product.name == "Producto Test"
    assert product.price == 99.99


def test_create_product_invalid_price():
    """Debe fallar con precio inválido"""
    with pytest.raises(ValueError):
        Product.create(
            sku="TEST-002",
            name="Producto Invalid",
            price=0
        )


def test_update_stock():
    """Debe actualizar stock"""
    product = Product.create(
        sku="TEST-003",
        name="Producto Stock",
        price=10.00,
        stock_quantity=100
    )
    
    product.update_stock(-60)
    assert product.stock_quantity == 40


def test_needs_reorder():
    """Debe detectar cuando necesita reorden"""
    product = Product.create(
        sku="TEST-004",
        name="Producto Reorder",
        price=10.00,
        stock_quantity=5,
        reorder_point=10
    )
    
    assert product.needs_reorder() is True