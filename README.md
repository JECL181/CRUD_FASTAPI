# CRUD FastAPI

Aplicación web CRUD (Crear, Leer, Actualizar, Eliminar) para gestionar
**Productos**, **Países** y **Códigos de Barras**.

- **Backend:** Python + FastAPI + **SQLAlchemy (ORM)** + **Alembic** + MySQL/MariaDB (XAMPP)
- **Frontend:** JavaScript vanilla organizado con arquitectura **MVC** (Modelo-Vista-Controlador)

Frontend y backend son **independientes**: se ejecutan por separado y se
comunican por HTTP (peticiones `fetch` con CORS).

---

## Estructura del proyecto

```
CRUD_FASTAPI/
├── backend/                     ← BACKEND (Python)
│   ├── app/
│   │   ├── main.py              ← instancia FastAPI + CORS + registra routers
│   │   ├── config.py            ← configuración (.env): DATABASE_URL, CORS
│   │   ├── database.py          ← engine, sesión y Base de SQLAlchemy
│   │   ├── models.py            ← modelos ORM (tablas: productos, paises, codigos_barras)
│   │   ├── schemas.py           ← modelos Pydantic (JSON de entrada)
│   │   └── routers/             ← endpoints por recurso
│   │       ├── productos.py     ← GET/POST/PUT/DELETE /productos...
│   │       ├── paises.py        ← GET/POST/DELETE /paises...
│   │       └── codigos_barras.py← GET/POST/DELETE /codigos_barras...
│   ├── alembic/
│   │   ├── env.py               ← puente Alembic ↔ app (URL + metadata)
│   │   └── versions/            ← archivos de migración (versiones de la BD)
│   ├── alembic.ini              ← configuración de Alembic
│   ├── requirements.txt         ← dependencias del backend
│   ├── .env.example             ← ejemplo de variables de entorno
│   └── .env                     ← tus credenciales (NO se sube a git)
├── frontend/                    ← FRONTEND (HTML/CSS/JS con MVC)
│   ├── index.html               ← vista principal
│   └── src/
│       ├── configuration/
│       │   ├── app.js           ← punto de entrada (bootstrap)
│       │   └── config.js        ← API_BASE (URL del backend)
│       ├── style/styles.css
│       ├── middlewares/         ← funciones compartidas
│       │   ├── helper-validator.js   (peticiones HTTP → fetch)
│       │   └── toast-validator.js    (mensajes toast)
│       └── app/
│           ├── products/    → model / controller / routes
│           ├── countries/   → model / controller / routes
│           └── barcodes/    → model / controller / routes
├── .gitignore                   ← excluye .env, .venv, __pycache__, .idea
├── README.md                    ← este archivo
├── DOCUMENTACION.MD             ← documentación de la reestructuración MVC
└── AGENTS.md                    ← guía de comandos y convenciones
```

---

## Requisitos

- Python 3.12+ (el `.venv` del proyecto usa 3.14)
- XAMPP con **MySQL/MariaDB** encendido (solo para usar la API)
- Node.js (solo para verificar sintaxis del frontend)

---

## Cómo ejecutar

### 1. Instalar dependencias (solo la primera vez)

```bash
# Activar el entorno virtual
# Windows
.venv\Scripts\activate
# Linux / macOS
source .venv/bin/activate

# Instalar dependencias del backend
pip install -r backend/requirements.txt
```

### 2. Configurar las variables de entorno

```bash
# Windows (desde la carpeta backend/)
cd backend
copy .env.example .env

# Linux / macOS
cd backend
cp .env.example .env
```

Edita `backend/.env` si tu MySQL tiene contraseña o cambia de puerto:

```
DATABASE_URL=mysql+mysqlconnector://root@localhost:3306/crud_practicas
FRONTEND_ORIGINS=http://localhost:5000,http://127.0.0.1:5000,http://localhost:8123,http://127.0.0.1:8123
```

### 3. Levantar el backend (terminal 1)

```bash
cd backend
uvicorn app.main:app --reload
```

- API: `http://localhost:8000`
- Documentación interactiva: `http://localhost:8000/docs`

> El backend puede arrancar **sin XAMPP**: la conexión a MySQL es perezosa
> y solo se abre cuando llega la primera petición que consulta datos.

### 4. Levantar el frontend (terminal 2)

```bash
# Desde la raíz del proyecto
python -m http.server 5000 --directory frontend
```

Abre **http://localhost:5000** en el navegador. El frontend llama al backend
en `http://localhost:8000` (URL definida en `frontend/src/configuration/config.js`).

### 5. XAMPP

Inicia **MySQL** desde el panel de XAMPP **antes** de usar el CRUD
(listado/guardado de datos). Apache de XAMPP **no** hace falta:
el frontend no lo usa.

---

## Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/productos` | Lista todos los productos |
| GET | `/productos/{id}` | Devuelve un producto (o `null`) |
| POST | `/productos` | Crea un producto |
| PUT | `/productos/{id}` | Modifica un producto |
| DELETE | `/productos/{id}` | Elimina un producto |
| GET | `/paises` | Lista todos los países |
| POST | `/paises` | Crea un país |
| DELETE | `/paises/{id}` | Elimina un país |
| GET | `/codigos_barras` | Lista códigos (con JOIN a producto y país) |
| POST | `/codigos_barras` | Crea un código de barras |
| DELETE | `/codigos_barras/{id}` | Elimina un código |

---

## Base de datos (MySQL de XAMPP)

- Se usa la **misma base de datos de siempre**: `crud_practicas`
  (adminístrala con phpMyAdmin como hasta ahora).
- Las credenciales **ya no están en el código**: viven en `backend/.env`.
- El acceso a los datos se hace con **SQLAlchemy** (`backend/app/models.py`),
  sin consultas SQL escritas dentro de strings.

### Migraciones con Alembic

La estructura de la base de datos se administra con Alembic
(archivos dentro de `backend/alembic/versions/`). Ver comandos en
[AGENTS.md](AGENTS.md) y el procedimiento de estado inicial en el
resumen de la reestructuración.

---

## Arquitectura del frontend (MVC)

Cada sección (products, countries, barcodes) tiene 3 archivos:

| Capa | Archivo | Responsabilidad |
|------|---------|-----------------|
| **Model** | `*.model.js` | Hace las peticiones al backend (`fetch`) |
| **Controller** | `*.controller.js` | Valida, orquesta y pinta las tablas en el HTML |
| **Routes** | `*.routes.js` | Conecta botones/formularios con el controlador |

Las funciones compartidas viven en `src/middlewares/`, la configuración en
`src/configuration/` y `src/configuration/app.js` solo inicia la aplicación.

---

## Documentación de cambios

- [DOCUMENTACION.MD](DOCUMENTACION.MD) — reestructuración del frontend a MVC.
- [AGENTS.md](AGENTS.md) — comandos, convenciones y estructura para trabajar
  en el proyecto.
