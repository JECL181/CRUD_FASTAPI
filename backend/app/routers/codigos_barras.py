"""ROUTER DE CODIGOS DE BARRAS (endpoints /codigos_barras).

NUEVO: antes estos endpoints vivian en main.py y llamaban a
database/codigos_barras.py (SQL en strings, incluido un JOIN manual).
Ahora SQLAlchemy construye el JOIN con select().join().

Endpoints y respuestas SIN CAMBIOS:
- GET    /codigos_barras      -> [[id, codigo, producto, pais], ...]
- POST   /codigos_barras      -> {"mensaje": "Código de barras registrado"}
- DELETE /codigos_barras/{id} -> {"mensaje":"Codigo de barras eliminado"}
"""

from fastapi import APIRouter, Depends
from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from app.database import get_db
from app import models, schemas

router = APIRouter()


@router.post("/codigos_barras")
def crear_codigo_barra(codigo_barra: schemas.CodigoBarra, db: Session = Depends(get_db)):
    # NUEVO: reemplaza a insertar_codigo_barra() + conexion.commit().
    db.add(
        models.CodigoBarra(
            id_producto=codigo_barra.id_producto,
            id_pais=codigo_barra.id_pais,
            codigo=codigo_barra.codigo,
        )
    )
    db.commit()
    return {"mensaje": "Código de barras registrado"}


@router.get("/codigos_barras")
def obtener_codigos(db: Session = Depends(get_db)):
    # NUEVO: reemplaza al SELECT con JOIN manual que estaba en
    # database/codigos_barras.py. El orden de las columnas es el mismo
    # del SQL anterior (cb.id, cb.codigo, p.nombre, pa.nombre_pais)
    # porque el frontend lee codigo[0], codigo[1], codigo[2], codigo[3].
    filas = db.execute(
        select(
            models.CodigoBarra.id,
            models.CodigoBarra.codigo,
            models.Producto.nombre,
            models.Pais.nombre_pais,
        )
        .select_from(models.CodigoBarra)
        .join(models.Producto, models.CodigoBarra.id_producto == models.Producto.id_productos)
        .join(models.Pais, models.CodigoBarra.id_pais == models.Pais.id_pais)
    ).all()
    return [list(fila) for fila in filas]


@router.delete("/codigos_barras/{id}")
def eliminar_codigo_barras(id: int, db: Session = Depends(get_db)):
    # NUEVO: reemplaza a "DELETE FROM codigos_barras WHERE id = %s"
    db.execute(delete(models.CodigoBarra).where(models.CodigoBarra.id == id))
    db.commit()
    return {"mensaje": "Codigo de barras eliminado"}
