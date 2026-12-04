"""ROUTER DE PRODUCTOS (endpoints /productos).

NUEVO: antes todos los endpoints vivian en main.py y llamaban a
funciones con SQL en database/productos.py. Ahora cada recurso tiene
su propio router (archivo) y las consultas las genera SQLAlchemy.

Endpoints y respuestas SIN CAMBIOS respecto al codigo anterior:
- GET    /productos        -> [[id, nombre, precio], ...]
- GET    /productos/{id}   -> [id, nombre, precio]  o  null
- POST   /productos        -> {"mensaje": "Producto Registrado"}
- PUT    /productos/{id}   -> {"mensaje": "producto modificado"}
- DELETE /productos/{id}   -> {"mensaje": "Producto Retirado"}
"""

from fastapi import APIRouter, Depends
from sqlalchemy import delete, select, update
from sqlalchemy.orm import Session

from app.database import get_db
from app import models, schemas

router = APIRouter()


# --CREATE --
@router.post("/productos")
def crear_producto(producto: schemas.Producto, db: Session = Depends(get_db)):
    # NUEVO: reemplaza a insertar_producto() + conexion.commit().
    # db.add() agrega el objeto a la sesion; db.commit() lo graba en MySQL.
    db.add(models.Producto(nombre=producto.nombre, precio=producto.precio))
    db.commit()
    return {"mensaje": "Producto Registrado"}

# -- READ --
@router.get("/productos")
def obtener_productos(db: Session = Depends(get_db)):
    # NUEVO: esto reemplaza a "SELECT * FROM productos".
    # Se piden las 3 columnas EN EL MISMO ORDEN que devuelve el SQL
    # anterior, porque el frontend las lee por posicion (producto[0], [1], [2]).
    filas = db.execute(
        select(models.Producto.id_productos, models.Producto.nombre, models.Producto.precio)
    ).all()
    # list(fila) convierte cada fila en [id, nombre, precio] -> mismo JSON que antes
    return [list(fila) for fila in filas]


# Variacion del READ
@router.get("/productos/{id}")
def obtener_producto(id: int, db: Session = Depends(get_db)):
    # NUEVO: reemplaza a "SELECT * FROM productos WHERE id_productos = %s".
    # Si no existe, devuelve None (JSON null), igual que fetchone() antes.
    fila = db.execute(
        select(models.Producto.id_productos, models.Producto.nombre, models.Producto.precio)
        .where(models.Producto.id_productos == id)
    ).first()
    return list(fila) if fila is not None else None


# --UPDATE--
@router.put("/productos/{id}")
def modificar_producto(id: int, producto: schemas.Producto, db: Session = Depends(get_db)):
    # NUEVO: reemplaza a "UPDATE productos SET nombre = %s, precio = %s WHERE ..."
    db.execute(
        update(models.Producto)
        .where(models.Producto.id_productos == id)
        .values(nombre=producto.nombre, precio=producto.precio)
    )
    db.commit()
    return {"mensaje": "producto modificado"}


# --DELETE--
@router.delete("/productos/{id}")
def eliminar_producto(id: int, db: Session = Depends(get_db)):
    # NUEVO: reemplaza a "DELETE FROM productos WHERE id_productos = %s".
    # Si el id no existe simplemente no borra nada y responde igual
    # (mismo comportamiento que el codigo anterior).
    db.execute(delete(models.Producto).where(models.Producto.id_productos == id))
    db.commit()
    return {"mensaje": "Producto Retirado"}
