"""PUNTO DE ENTRADA DEL BACKEND (FastAPI).

NUEVO: este archivo reemplaza al main.py de la raiz.
Antes main.py mezclaba todo: CORS, los 11 endpoints y los commit()
manuales de la base de datos. Ahora solo arma la aplicacion:

1. Crea la instancia de FastAPI.
2. Configura CORS con los origenes definidos en variables de entorno.
3. Registra los routers (un archivo por recurso).
33
Ningun endpoint guardado en variables globales: todo el estado
vive en la base de datos y la configuracion viene del entorno,
asi el backend no depende de tener UNA sola instancia en memoria.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routers import codigos_barras, paises, productos

app = FastAPI(title="CRUD FastAPI")

# Permite que el navegador haga peticiones fetch() desde el frontend
app.add_middleware(
    CORSMiddleware,  # Regla de seguridad
    # NUEVO: los origenes ya no estan escritos a mano aqui; salen de la
    # variable de entorno FRONTEND_ORIGINS (ver app/config.py y .env.example).
    # Asi el frontend puede correr en otro puerto/máquina sin tocar codigo.
    allow_origins=settings.origenes_cors,
    allow_methods=["*"],  # Permite cualquier metodo
    allow_headers=["*"],  # Permite cualquier encabezado
)

# NUEVO: cada recurso tiene su propio router (app/routers/*.py).
# include_router registra todas las rutas definidas en cada archivo.
# Es la misma lista de endpoints que tenia el main.py anterior.
app.include_router(productos.router)
app.include_router(paises.router)
app.include_router(codigos_barras.router)
