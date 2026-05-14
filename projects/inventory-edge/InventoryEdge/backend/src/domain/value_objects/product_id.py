from dataclasses import dataclass
from uuid import UUID


@dataclass(frozen=True)
class ProductId:
    value: UUID

    def __post_init__(self):
        if not isinstance(self.value, UUID):
            raise ValueError("ProductId must be a UUID")

    def __str__(self) -> str:
        return str(self.value)