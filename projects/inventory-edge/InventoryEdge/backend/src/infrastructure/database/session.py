from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from infrastructure.config.settings import settings

# Crear engine de SQLAlchemy
engine = create_engine(
    settings.DATABASE_URL,
    echo=settings.DEBUG,
    pool_pre_ping=True,
    pool_size=5,
    max_overflow=10
)

# Crear sesión
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


def get_db() -> Session:
    """
    Dependencia para obtener sesión de base de datos
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def init_db() -> None:
    """
    Inicializar base de datos creando todas las tablas
    """
    from infrastructure.database.models import Base
    Base.metadata.create_all(bind=engine)