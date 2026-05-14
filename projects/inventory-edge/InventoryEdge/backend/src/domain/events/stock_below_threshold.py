from dataclasses import dataclass, field
from datetime import datetime 
from typing import Any
@dataclass
class StockBelowThresholdEvent:
    product_id: str
    product_name: str
    sku: str
    current_stock: int
    reorder_point: int
    timestamp: datetime = field(default_factory=datetime.utcnow)
    
    def to_dict(self) -> dict[str, Any]:
        return {
            "event_type": "stock_below_threshold",
            "product_id": self.product_id,
            "product_name": self.product_name,
            "sku": self.sku,
            "current_stock": self.current_stock,
            "reorder_point": self.reorder_point,
            "timestamp": self.timestamp.isoformat(),
            "severity": "critical" if self.current_stock == 0 else "warning"
        }
