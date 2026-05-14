from pydantic import BaseModel, Field
from typing import Optional

class CreateProductSchema(BaseModel):
    sku: str = Field(..., min_length=3, description="Código único del producto")
    name: str = Field(..., min_length=1, description="Nombre del producto")
    price: float = Field(..., gt=0, description="Precio debe ser mayor a 0")
    stock_quantity: int = Field(0, ge=0, description="Cantidad inicial")
    reorder_point: int = Field(10, ge=0, description="Punto de reorden")

class UpdateStockSchema(BaseModel):
    quantity_change: int = Field(..., description="Cantidad a sumar (+) o restar (-)")