"""Conexion y sesion de base de datos con SQLAlchemy.

NUEVO: este archivo reemplaza a database/conexion.py.
Antes existia una conexion mysql.connector GLOBAL y un cursor GLOBAL
compartido por todo el programa. Eso funciona mal cuando hay varias
peticiones al mismo tiempo (toda la app comparte un mismo cursor).

Ahora:
- engine      -> fabrica de conexiones (no conecta hasta el primer query)
- SessionLocal-> fabrica de sesiones (una sesion = un trabajo sobre la BD)
- get_db      -> entrega una sesion POR PETICION y la cierra al final
"""

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

from app.config import settings

# ============================================================
# CONFIGURACION DE BASE DE DATOS
# Se encarga de crear la conexión/sesión utilizada
# por SQLAlchemy para comunicarse con MySQL.
# ============================================================

# NUEVO: create_engine NO abre una conexion a MySQL de inmediato.
# Por eso el backend puede arrancar aunque XAMPP este apagado:
# la conexion real se hace en el primer query.
# pool_pre_ping=True comprueba la conexion antes de usarla
# (evita errores si MySQL se reinicia).
engine = create_engine(settings.DATABASE_URL, pool_pre_ping=True)

# NUEVO: SessionLocal es una "fabrica" de sesiones.
# Cada peticion HTTP obtiene su propia sesion con SessionLocal().
SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    expire_on_commit=False,
)
#-- sessionmaker es una "FUNCION CONFIGURABLE"
#-- Dicha funcion convierte la variable SessionLocal en una CLASE del tipo FABRICA
# -- Permite que la variable se transforme en una FABRICA DE OBJETOS de SESSION

# NUEVO: Base es la clase de la que heredan todos los modelos ORM.
# Su metadata (Base.metadata) es el inventario de tablas que usa
# Alembic para comparar los modelos contra la base de datos real.
class Base(DeclarativeBase):
    pass


def get_db():
    """Dependencia de FastAPI: entrega una sesion de base de datos.

    - Se ejecuta al empezar la peticion (abre la sesion).
    - "yield" pausa la funcion mientras el endpoint trabaja.
    - El bloque "finally" cierra la sesion SIEMPRE, aunque falle el endpoint.
    Reemplaza el commit manual y el cursor global del codigo anterior.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
