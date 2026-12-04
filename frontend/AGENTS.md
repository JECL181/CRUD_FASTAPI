# AGENTS.md — Frontend

> Guía de la carpeta `frontend/`. La documentación general del proyecto
> (backend, base de datos, comandos completos) vive en el `AGENTS.md`
> de la **raíz** del proyecto.

## Proyecto

Frontend **vanilla JS** organizado en **MVC** (Modelo-Vista-Controlador)
para un backend **FastAPI + SQLAlchemy** que corre por separado en
`http://localhost:8000`.

Este frontend **no depende** de que FastAPI lo sirva: se sirve con un
servidor estático propio y se comunica con el backend por `fetch` (CORS).

## Comandos

> Todos los comandos se ejecutan desde la **raíz del proyecto**.

```bash
# Servir esta carpeta (frontend/) para previsualizar
python -m http.server 5000 --directory frontend

# Verificar sintaxis de todos los JS del frontend
for f in frontend/src/configuration/*.js frontend/src/middlewares/*.js \
         frontend/src/app/products/*.js \
         frontend/src/app/countries/*.js \
         frontend/src/app/barcodes/*.js; do
  node --check "$f"
done
```

- El frontend abre en `http://localhost:5000` (8123 también está permitido
  en el CORS del backend).
- La URL del backend se configura en `frontend/src/configuration/config.js`.

### Pruebas

No hay framework de pruebas configurado. Las verificaciones disponibles:
1. `node --check` sobre cada archivo JS del frontend (sintaxis).
2. Levantar `python -m http.server` sobre `frontend/` y comprobar HTTP 200
   de `index.html`, los módulos JS y el CSS.
3. Importar los módulos con Node para comprobar que las rutas de `import`
   relativas resuelven correctamente.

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
- Los comentarios de código nuevo llevan la marca `/* NUEVO: ... */`.
- El backend expone: `/productos`, `/paises`, `/codigos_barras` (GET/POST/DELETE,
  PUT solo en productos) — mismos endpoints que antes de la reestructuración.
- **Las respuestas GET del backend son arreglos posicionales**
  (`producto[0]`, `pais[1]`, `codigo[3]`): el orden de columnas lo define
  el backend y no debe cambiar sin actualizar también los controllers.
