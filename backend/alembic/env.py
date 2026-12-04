"""Configuracion de Alembic.

Alembic es el sistema de "control de versiones" de la ESTRUCTURA de la
base de datos (tablas y columnas). Este archivo es el puente entre
Alembic y el proyecto:

- toma la URL de conexion desde app/config.py (mismo .env que FastAPI)
- toma Base.metadata desde app/models.py (inventario de tablas ORM)
  para poder comparar "como esta la BD" contra "como estan los modelos"
  y generar asi las migraciones con  alembic revision --autogenerate
"""

import sys
from logging.config import fileConfig
from pathlib import Path

from sqlalchemy import pool

from alembic import context

# NUEVO: permite importar el paquete "app" aunque alembic se ejecute
# desde cualquier carpeta. backend/ es el padre de alembic/.
sys.path.insert(0, str(Path(__file__).parents[1]))

from app.config import settings  # noqa: E402
from app.database import Base  # noqa: E402
from app import models  # noqa: E402  (importa los modelos ORM y los registra en Base.metadata)

# Este es el objeto Config de Alembic (lee alembic.ini)
config = context.config

# NUEVO: la URL de conexion NO se escribe en alembic.ini; se toma de la
# misma variable DATABASE_URL que usa el backend (app/config.py -> .env).
# Asi solo existe UNA fuente de verdad para la conexion.
config.set_main_option("sqlalchemy.url", settings.DATABASE_URL)

# Configura el registro de logs de Alembic segun alembic.ini
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# NUEVO: metadata de SQLAlchemy = el inventario de tablas declaradas
# en app/models.py (productos, paises, codigos_barras).
# Es lo que Alembic compara contra la base de datos real.
target_metadata = Base.metadata


def run_migrations_offline() -> None:
    """Ejecuta las migraciones en modo "offline" (SIN conectar a la BD).

    Solo imprime el SQL que se ejecutaria. Sirve para REVISAR una
    migracion antes de aplicarla:   alembic upgrade head --sql
    """
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    """Ejecuta las migraciones en modo "online" (conectandose a MySQL).

    Abre una conexion real y aplica los cambios definidos en los
    archivos de alembic/versions/ dentro de una transaccion.
    """
    connectable = engine_from_config_conn()

    with connectable.connect() as connection:
        context.configure(
            connection=connection, target_metadata=target_metadata
        )

        with context.begin_transaction():
            context.run_migrations()


def engine_from_config_conn():
    """Crea el engine de SQLAlchemy a partir de la URL ya configurada."""
    from sqlalchemy import engine_from_config

    return engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
