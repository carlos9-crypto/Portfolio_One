from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class GroupCreate(BaseModel):
    name: str
    description: Optional[str] = None

class GroupResponse(BaseModel):
    id: int
    name: str
    description: Optional[str]
    created_by: int
    created_at: datetime
    
    class Config:
        from_attributes = True