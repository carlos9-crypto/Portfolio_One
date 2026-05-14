from dataclasses import dataclass
import re


@dataclass(frozen=True)
class SKU:
    value: str

    def __post_init__(self):
        if not self.value or len(self.value.strip()) == 0:
            raise ValueError("SKU cannot be empty")
        
        if not re.match(r'^[a-zA-Z0-9\-]+$', self.value):
            raise ValueError("SKU must be alphanumeric")

    def __str__(self) -> str:
        return self.value