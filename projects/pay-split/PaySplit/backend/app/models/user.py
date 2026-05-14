from sqlalchemy import Column, Integer, String, DateTime, Boolean, Table
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from ..database import Base

# Importar la tabla intermedia
from .group import group_members

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    username = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String, nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    groups = relationship("Group", secondary=group_members, back_populates="members")