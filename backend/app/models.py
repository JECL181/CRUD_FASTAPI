"""MODELOS ORM (SQLAlchemy) -> tablas de MySQL.

NUEVO: este archivo reemplaza las consultas SQL que estaban escritas
dentro de strings en database/productos.py, database/paises.py y
database/codigos_barras.py.

Un "modelo ORM" es una clase de Python que SQLAlchemy traduce a una
tabla de la base de datos:
    class Producto(Base)  ->  tabla "productos"
    nombre: Mapped[str]   ->  columna "nombre"

A partir de aqui NO se escriben INSERT/SELECT/UPDATE/DELETE a mano:
SQLAlchemy genera esas consultas a partir de estas clases.
Los nombres de tabla y columna se dejaron IGUAL que en MySQL para
no cambiar el comportamiento del CRUD.
"""

from sqlalchemy import Float, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Producto(Base):
    """Modelo ORM de la tabla 'productos'.
    MAPEO DE LA TABLA DE SQL QUE HACEMOS DESDE PYTHON"""

    # NUEVO: __tablename__ y los nombres de atributo deben coincidir
    # exactamente con la tabla real (productos: id_productos, nombre, precio).
    __tablename__ = "productos"

    id_productos: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    nombre: Mapped[str] = mapped_column(String(100))
    precio: Mapped[float] = mapped_column(Float)

    # Relacion: un producto puede tener muchos codigos de barras
    codigos: Mapped[list["CodigoBarra"]] = relationship(back_populates="producto")


class Pais(Base):
    """Modelo ORM de la tabla 'paises'."""

    __tablename__ = "paises"

    id_pais: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    nombre_pais: Mapped[str] = mapped_column(String(100))

    # Relacion: un pais puede aparecer en muchos codigos de barras
    codigos: Mapped[list["CodigoBarra"]] = relationship(back_populates="pais")


class CodigoBarra(Base):
    """Modelo ORM de la tabla 'codigos_barras'.

    Es la tabla que RELACIONA productos con paises: cada fila guarda
    el codigo de barras de un producto en un pais concreto.
    """

    __tablename__ = "codigos_barras"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)

    # NUEVO: ForeignKey = "llave foranea". Indica que estos valores deben
    # existir en la tabla referenciada (mismas columnas que ya usa el SQL
    # actual: cb.id_producto = p.id_productos / cb.id_pais = pa.id_pais).
    id_producto: Mapped[int] = mapped_column(ForeignKey("productos.id_productos"))
    id_pais: Mapped[int] = mapped_column(ForeignKey("paises.id_pais"))
    codigo: Mapped[str] = mapped_column(String(100))

    # Relaciones: permiten acceder al objeto completo, por ejemplo
    # codigo.producto.nombre en lugar de hacer un JOIN a mano.
    producto: Mapped["Producto"] = relationship(back_populates="codigos")
    pais: Mapped["Pais"] = relationship(back_populates="codigos")
