import os
from typing import Optional
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Configuración de la aplicación"""
    
    # Application
    ENVIRONMENT: str = "development"
    DEBUG: bool = True
    SECRET_KEY: str = "dev-secret-key-change-in-production"
    
    # Database
    DB_HOST: str = "localhost"
    DB_PORT: int = 5432
    DB_USER: str = "inventory_user"
    DB_PASSWORD: str = "secure_password_123"
    DB_NAME: str = "inventory_edge"
    
    @property
    def DATABASE_URL(self) -> str:
        # Usar SQLite para desarrollo local
        return "sqlite:///./inventory_edge.db"
    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()