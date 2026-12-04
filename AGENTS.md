# AGENTS.md

## Proyecto

CRUD web **separado en dos carpetas**:

- **Backend** (`backend/`): FastAPI + SQLAlchemy (ORM) + Alembic + MySQL/MariaDB de XAMPP.
- **Frontend** (`frontend/`): JavaScript vanilla organizado en **MVC**
  (Modelo-Vista-Controlador), servido de forma independiente.

Se comunican por HTTP: el frontend hace `fetch` a `http://localhost:8000`.

## Comandos

### Backend (API)

```bash
# Activar el entorno virtual (desde la raíz del proyecto)
.venv\Scripts\activate        # Windows
source .venv/bin/activate     # Linux / macOS

# Instalar dependencias (solo la primera vez)
pip install -r backend/requirements.txt

# Levantar la API (IMPORTANTE: desde la carpeta backend/)
cd backend
uvicorn app.main:app --reload
```

- API: `http://localhost:8000`
- Doc interactiva: `http://localhost:8000/docs`
- Variables de entorno: `backend/.env` (copiar antes desde `backend/.env.example`)
- La API puede arrancar con XAMPP apagado; solo fallan las peticiones
  que consultan datos.

### Frontend (independiente del backend)

```bash
# Servir la carpeta frontend/ (desde la raíz del proyecto)
python -m http.server 5000 --directory frontend

# Verificar sintaxis de todos los JS del frontend
for f in frontend/src/configuration/*.js frontend/src/middlewares/*.js \
         frontend/src/app/products/*.js \
         frontend/src/app/countries/*.js \
         frontend/src/app/barcodes/*.js; do
  node --check "$f"
done
```

- El frontend abre en `http://localhost:5000` (y también funciona en 8123,
  ambos orígenes están permitidos en CORS).
- La URL del backend se configura en `frontend/src/configuration/config.js`.

### Alembic (migraciones de la base de datos)

```bash
cd backend

# Ver historial de migraciones (no necesita la BD encendida)
alembic history

# Generar una migración comparando modelos ORM vs BD real (BD encendida)
alembic revision --autogenerate -m "descripcion"

# Revisar el SQL sin ejecutarlo
alembic upgrade head --sql

# Aplicar migraciones (BD encendida)
alembic upgrade head
```

**Nunca** ejecutar `revision --autogenerate` ni `upgrade` sin revisar el
archivo generado en `backend/alembic/versions/`.

### Base de datos (XAMPP)

- MySQL/MariaDB de XAMPP debe estar **encendido** para usar el CRUD.
- Apache de XAMPP **no** hace falta (el frontend se sirve aparte).
- Base de datos: `crud_practicas` (se administra con phpMyAdmin).

### Pruebas

No hay framework de pruebas configurado. Las verificaciones disponibles:
1. `node --check` sobre cada archivo JS del frontend (sintaxis).
2. Servir `frontend/` con `python -m http.server` y comprobar HTTP 200
   de `index.html`, módulos JS y CSS.
3. Levantar el backend y comprobar `http://localhost:8000/openapi.json`
   y `http://localhost:8000/docs` (funciona sin base de datos).
4. Verificar que no existan consultas SQL en strings en `backend/app/`
   (deben quedar solo comentarios `NUEVO:` que las mencionan).

## Estructura del backend (FastAPI + SQLAlchemy)

```
backend/
├── app/
│   ├── main.py            instancia FastAPI, CORS y include_router
│   ├── config.py          Settings (.env): DATABASE_URL, FRONTEND_ORIGINS
│   ├── database.py        engine + SessionLocal + get_db() + Base
│   ├── models.py          modelos ORM → tablas MySQL (Base.metadata)
│   ├── schemas.py         modelos Pydantic → JSON de entrada
│   └── routers/           un archivo por recurso (endpoints)
├── alembic/
│   ├── env.py             importa settings + Base.metadata
│   └── versions/          migraciones generadas
├── alembic.ini
├── requirements.txt
├── .env.example           (plantilla sin credenciales)
└── .env                   (credenciales reales; NO se sube a git)
```

Convenciones del backend:
- Los endpoints NO cambian de nombre ni de método: se conservan los 11
  originales (`/productos`, `/paises`, `/codigos_barras`).
- Las respuestas GET devuelven **arreglos en el mismo orden de columnas**
  que el SQL anterior, porque el frontend las lee por posición
  (`producto[0]`, `pais[1]`, `codigo[3]`).
- Las respuestas de escritura devuelven `{"mensaje": "..."}` igual que antes.
- Las consultas SQL **no** se escriben en strings: se generan con
  SQLAlchemy (`select()`, `update()`, `delete()` sobre modelos ORM).
- Comentarios del código nuevo con la marca `# NUEVO: ...` (Python)
  y `/* NUEVO: ... */` (JavaScript).

## Estructura del frontend (MVC)

```
frontend/
├── index.html            VISTA principal (sin onclick inline)
└── src/
    ├── configuration/
    │   ├── app.js        PUNTO DE ENTRADA: importa módulos e inicia
    │   └── config.js     API_BASE (URL del backend)
    ├── style/styles.css          estilos
    ├── middlewares/              funciones compartidas
    │   ├── helper-validator.js   api() → fetch al backend
    │   └── toast-validator.js    toastExito / toastError
    └── app/
        ├── products/  → products.model.js  | products.controller.js  | products.routes.js
        ├── countries/ → countries.model.js | countries.controller.js | countries.routes.js
        └── barcodes/  → barcodes.model.js  | barcodes.controller.js  | barcodes.routes.js
```

Convenciones por capa:
- **model** (`*.model.js`): solo peticiones HTTP al backend, devuelve datos.
- **controller** (`*.controller.js`): lee/escribe formularios, valida, pinta tablas.
- **routes** (`*.routes.js`): `registrarEventos<Modulo>()` conecta botones del HTML
  con el controlador; usa delegación de eventos en los `tbody`.
- **middlewares**: código compartido e independiente por módulo.
- `app.js` solo hace bootstrap: llama `registrarEventos...()` de cada módulo,
  configura pestañas y hace la carga inicial.

## Notas importantes

- Los **ids del HTML** están en español (`tabla-productos`, `prod-nombre`, etc.);
  las **carpetas y archivos JS** están en inglés. Mantener esa convención.
- El frontend usa **ES modules** (`<script type="module">`): al agregar un
  archivo hay que exportarlo e importarlo desde su módulo o desde `app.js`.
- No agregar `onclick` inline al HTML: asignar los eventos desde los `routes`.
- Los botones de las filas de las tablas usan `data-accion`, `data-id`, etc.
  y se escuchan por delegación de eventos.
- El backend expone: `/productos`, `/paises`, `/codigos_barras` (GET/POST/DELETE,
  PUT solo en productos) — mismos endpoints que desde antes de la
  reestructuración.
