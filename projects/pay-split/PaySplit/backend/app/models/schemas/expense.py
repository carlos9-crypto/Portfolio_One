from pydantic import BaseModel
from datetime import datetime
from typing import List

class ExpenseCreate(BaseModel):
    description: str
    amount: float
    paid_by: int
    group_id: int
    split_equally: bool = True
    user_ids: List[int] = []

class ExpenseResponse(BaseModel):
    id: int
    description: str
    amount: float
    paid_by: int
    group_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True