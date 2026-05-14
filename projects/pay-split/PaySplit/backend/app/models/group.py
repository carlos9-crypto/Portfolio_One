from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Table
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from ..database import Base

# Tabla intermedia para miembros del grupo
group_members = Table(
    'group_members', Base.metadata,
    Column('id', Integer, primary_key=True),
    Column('group_id', Integer, ForeignKey('groups.id')),
    Column('user_id', Integer, ForeignKey('users.id')),
    Column('joined_at', DateTime(timezone=True), server_default=func.now())
)

class Group(Base):
    __tablename__ = "groups"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(String, nullable=True)
    created_by = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    creator = relationship("User", foreign_keys=[created_by])
    expenses = relationship("Expense", back_populates="group", cascade="all, delete-orphan")
    members = relationship("User", secondary=group_members, back_populates="groups")

# Agregar relación inversa en User