# DOCUMENTACION — Reestructuración a MVC del Frontend

Este documento explica de forma completa y sencilla todos los cambios realizados
para convertir el archivo monolítico `frontend/src/configuration/app.js` en una aplicación con
arquitectura **MVC (Modelo - Vista - Controlador)**.

---

## 1. ¿Qué se hizo y por qué?

Antes, **todo** el código del frontend (conexión con el backend, mensajes,
pintado de tablas, CRUD de productos, países y códigos) vivía en un único
archivo: `frontend/src/configuration/app.js`. Eso hacía que el archivo fuera difícil de leer,
mantener y escalar.

Ahora el código está **dividido por responsabilidades y por módulo** siguiendo
el patrón **MVC**:

- **Model (Modelo):** solo hace peticiones al backend y devuelve datos. No toca el HTML.
- **Controller (Controlador):** lee/escribe los formularios, valida datos y pinta las tablas.
- **Routes (Rutas/Eventos):** conecta los botones del HTML con las funciones del controlador.
- **Middlewares:** funciones compartidas (peticiones HTTP y mensajes toast).

---

## 2. Estructura de carpetas nueva

```
frontend/
├── index.html                     ← vista principal (se corrigieron rutas y onclick)
└── src/
    ├── style/
    │   └── styles.css             ← estilos (sin cambios, solo se arregló su ruta)
    ├── configuration/
    │   └── app.js                 ← punto de entrada (solo inicia la app)
    ├── middlewares/
    │   ├── helper-validator.js    ← función api() para conectar con el backend
    │   └── toast-validator.js     ← mostrarToast, toastExito, toastError
    └── app/
        ├── products/              ← módulo de PRODUCTOS (antes carpeta "Productos")
        │   ├── products.model.js
        │   ├── products.controller.js
        │   └── products.routes.js
        ├── countries/             ← módulo de PAÍSES (antes carpeta "Paises")
        │   ├── countries.model.js
        │   ├── countries.controller.js
        │   └── countries.routes.js
        └── barcodes/              ← módulo de CÓDIGOS DE BARRAS (antes "Barcodes")
            ├── barcodes.model.js
            ├── barcodes.controller.js
            └── barcodes.routes.js
```

> Nota: `app.js` fue reubicado por el proyecto en `src/configuration/app.js`;
> sus importaciones relativas (`../app/...`) se ajustaron a esa nueva ubicación.

---

## 3. Cambio por archivo

### 3.1 `src/configuration/app.js` — PUNTO DE ENTRADA
- Se eliminó **toda** la lógica de CRUD que tenía.
- Ahora solo:
  1. Importa las funciones de los 3 módulos (`routes`).
  2. Define la navegación por pestañas (`cambiarSeccion`).
  3. Conecta los eventos de botones de cada módulo (`registrarEventos...`).
  4. Da la primera carga mostrando la pestaña de Productos.
- El código nuevo se marcó con comentarios `/* NUEVO: ... */`.

### 3.2 `frontend/index.html` — VISTA
- **Ruta del CSS corregida:** `href="styles.css"` → `href="src/style/styles.css"`
  (antes apuntaba a un archivo que no existía en esa ruta y el estilo no se cargaba).
- **Botones sin `onclick`:** se eliminaron los atributos `onclick="..."` del HTML.
  Ahora los eventos se asignan desde JavaScript (rutas). Para ello se agregaron `id`:
  - Productos: `btn-guardar-prod` (el de Cancelar ya tenía `btn-cancelar-prod`).
  - Países: `btn-guardar-pais`.
  - Códigos: `btn-guardar-cod`.
- **Script como módulo:** `<script type="module" src="src/configuration/app.js">`.
  Esto permite usar `import` / `export` entre los archivos JS.

### 3.3 `src/middlewares/helper-validator.js` — NUEVO
- Contiene la función `api(url, method, body)` que **se movió** de `app.js`.
- Hace las peticiones `fetch()` al backend y convierte la respuesta a JSON.
- Beneficio: se define una sola vez y cualquier módulo la importa.

### 3.4 `src/middlewares/toast-validator.js` — NUEVO
- Contiene las funciones de mensajes que **se movieron** de `app.js`:
  - `mostrarToast(mensaje, tipo)`: muestra la notificación flotante 3 segundos.
  - `toastExito(mensaje)`: mensaje verde de éxito.
  - `toastError(mensaje)`: mensaje rojo de error.

### 3.5 Módulo `products/` (Productos)
- **`products.model.js`** (Modelo): funciones de datos
  - `obtenerProductos()` — GET `/productos`.
  - `crearProducto(datos)` — POST `/productos`.
  - `modificarProducto(id, datos)` — PUT `/productos/{id}`.
  - `eliminarProducto(id)` — DELETE `/productos/{id}`.
- **`products.controller.js`** (Controlador):
  - Valida y guarda (`guardarProducto`): crea o actualiza según el `id`.
  - Edita (`editarProducto`): rellena el formulario para modificar.
  - Elimina (`eliminarProductoConfirmado`) con confirmación.
  - Carga y pinta la tabla (`cargarProductos`).
  - Limpieza/cancelación del formulario.
  - **Nota:** los botones Editar/Eliminar de cada fila ya no usan `onclick`;
    usan atributos `data-accion`, `data-id`, `data-nombre`, `data-precio`.
- **`products.routes.js`** (Rutas/Eventos):
  - Conecta el botón Guardar, el botón Cancelar y las filas de la tabla.
  - Usa **delegación de eventos**: un solo `addEventListener` en el `tbody`
    atiende los clics de todas las filas (las filas se crean y destruyen
    dinámicamente, por eso no se puede asignar un botón por fila).

### 3.6 Módulo `countries/` (Países)
- Igual estructura que `products/`, con:
  - `obtenerPaises()` — GET `/paises`.
  - `crearPais(datos)` — POST `/paises`.
  - `eliminarPais(id)` — DELETE `/paises/{id}`.
  - `guardarPais`, `eliminarPaisConfirmado`, `cargarPaises`, `registrarEventosPaises`.

### 3.7 Módulo `barcodes/` (Códigos de Barras)
- Igual estructura que los anteriores, con:
  - `obtenerCodigos()` — GET `/codigos_barras`.
  - `crearCodigo(datos)` — POST `/codigos_barras`.
  - `eliminarCodigo(id)` — DELETE `/codigos_barras/{id}`.
  - `guardarCodigo`, `eliminarCodigoConfirmado`, `cargarCodigos`, `registrarEventosCodigos`.

---

## 4. Renombrado de archivos y carpetas

Se pidió que los nombres (que estaban en español) pasaran a **inglés** con la
misma estructura. Cambios realizados:

| Antes | Después |
|-------|---------|
| `src/app/Productos/productos.routes.js` | `src/app/products/products.routes.js` |
| `src/app/Productos/productos.model.js` | `src/app/products/products.model.js` |
| `src/app/Productos/productos.controller.js` | `src/app/products/products.controller.js` |
| (no existía) carpeta de Países | `src/app/countries/` |
| (no existía) carpeta de Códigos | `src/app/barcodes/` |
| carpeta vacía `Paises` | eliminada (ya está `countries/`) |
| carpeta `Barcodes` (base vacía) | fusionada y normalizada a `barcodes/` |

- El nombre de las **funciones internas** de `app.js` original no cambió su
  concepto (cargar/guardar/eliminar), solo se movieron a sus módulos.
- Los **ids del HTML** (`tabla-productos`, `prod-nombre`, etc.) se conservaron
  para no romper el resto del proyecto.

---

## 5. Comentarios `NUEVO` en el código

Cada sección movida o creada tiene un comentario que explica qué hace y por qué,
resaltado con la palabra **NUEVO**, por ejemplo:

```javascript
/* NUEVO: Se movió la función api() desde app.js hasta aquí
   para separar la comunicación HTTP de la lógica de la vista. */
```

Esto hace el código fácil de entender para cualquier persona, incluso sin
conocimiento previo del proyecto.

---

## 6. Pruebas realizadas (sin base de datos)

La base de datos NO está activa, así que las pruebas no requirieron ejecutar
el backend. Se verificó:

1. **Sintaxis de JavaScript** de los 12 archivos con `node --check` → todos **OK**.
2. **Servidor estático** levantado sobre `frontend/` (`python -m http.server`):
   se comprobó con `curl` que **index.html, app.js, el CSS y los 12 módulos**
   responden **HTTP 200** (sin rutas rotas ni 404).
3. **Carga de módulos (imports):** con Node se importaron los 12 módulos y se
   confirmó que **todos cargan correctamente** y exportan las funciones
   esperadas (los 3 modelos, los 3 controladores, los 3 routes y los 2 middlewares).
4. **Importaciones resueltas:** las rutas relativas (`../middlewares/...`)
   apuntan a archivos que existen.

La vista HTML abre correctamente; al conectar la base de datos, el CRUD
funcionará con el backend de FastAPI (no se modificó nada en `main.py` ni en
`database/`).

---

## 7. Resumen de cambios en una tabla

| # | Archivo | Tipo de cambio |
|---|---------|----------------|
| 1 | `frontend/index.html` | Corregida ruta CSS; quitados `onclick`; `type="module"`; añadidos `id` a botones |
| 2 | `src/configuration/app.js` | De monolítico a punto de entrada (bootstrap) |
| 3 | `src/middlewares/helper-validator.js` | Creado: función `api()` |
| 4 | `src/middlewares/toast-validator.js` | Creado: toasts de éxito/error |
| 5 | `src/app/products/products.model.js` | Creado: datos de productos |
| 6 | `src/app/products/products.controller.js` | Creado: CRUD + pintado de tabla |
| 7 | `src/app/products/products.routes.js` | Creado: eventos de productos |
| 8 | `src/app/countries/countries.model.js` | Creado: datos de países |
| 9 | `src/app/countries/countries.controller.js` | Creado: CRUD + pintado de tabla |
| 10 | `src/app/countries/countries.routes.js` | Creado: eventos de países |
| 11 | `src/app/barcodes/barcodes.model.js` | Creado: datos de códigos de barras |
| 12 | `src/app/barcodes/barcodes.controller.js` | Creado: CRUD + pintado de tabla |
| 13 | `src/app/barcodes/barcodes.routes.js` | Creado: eventos de códigos de barras |
| 14 | carpetas `Productos`, `Paises` | Renombradas/eliminadas → `products`, `countries`, `barcodes` |