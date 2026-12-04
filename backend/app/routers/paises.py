"""ROUTER DE PAISES (endpoints /paises).

NUEVO: antes estos endpoints vivian en main.py y llamaban a
database/paises.py (SQL en strings). Ahora usa SQLAlchemy.

Endpoints y respuestas SIN CAMBIOS:
- GET    /paises      -> [[id_pais, nombre_pais], ...]
- POST   /paises      -> {"mensaje": "Pais Registrado"}
- DELETE /paises/{id} -> {"mensaje": "Pais Retirado"}
"""

from fastapi import APIRouter, Depends
from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from app.database import get_db
from app import models, schemas

router = APIRouter()


@router.post("/paises")
def crear_pais(pais: schemas.Pais, db: Session = Depends(get_db)):
    # NUEVO: reemplaza a insertar_pais() + conexion.commit().
    db.add(models.Pais(nombre_pais=pais.nombre_pais))
    db.commit()
    return {"mensaje": "Pais Registrado"}


@router.get("/paises")
def obtener_paises(db: Session = Depends(get_db)):
    # NUEVO: reemplaza a "SELECT * FROM paises".
    # Orden de columnas [id_pais, nombre_pais] igual que antes,
    # porque el frontend lee pais[0] y pais[1].
    filas = db.execute(
        select(models.Pais.id_pais, models.Pais.nombre_pais)
    ).all()
    return [list(fila) for fila in filas]


@router.delete("/paises/{id}")
def eliminar_pais(id: int, db: Session = Depends(get_db)):
    # NUEVO: reemplaza a "DELETE FROM paises WHERE id_pais = %s"
    db.execute(delete(models.Pais).where(models.Pais.id_pais == id))
    db.commit()
    return {"mensaje": "Pais Retirado"}
