"""ESQUEMAS PYDANTIC -> forma de los JSON que entran y salen por HTTP.

    --La estructura de los datos que entran/salen de la API.--

NUEVO: estos son los modelos que antes vivian en models.py de la raiz.
No tienen nada que ver con los modelos ORM de app/models.py:

- schemas.py (este archivo) -> valida el JSON de las peticiones (entrada).
- models.py                 -> representa las tablas de MySQL (datos).

FastAPI usa estas clases para:
1. Validar el cuerpo de POST/PUT (si llega mal, responde 422 automatico).
2. Documentar los endpoints en /docs.
"""

"""---Practicamente: Clases de validacion que heredan de BaseModel---"""
from pydantic import BaseModel


class Producto(BaseModel):
    """Cuerpo JSON de un producto: {"nombre": "...", "precio": 1.5}"""

    nombre: str
    precio: float


class Pais(BaseModel):
    """Cuerpo JSON de un pais: {"nombre_pais": "..."}"""

    nombre_pais: str


class CodigoBarra(BaseModel):
    """Cuerpo JSON de un codigo de barras.

    id_producto y id_pais son las llaves foraneas hacia las
    tablas productos y paises.
    """

    id_producto: int
    id_pais: int
    codigo: str
