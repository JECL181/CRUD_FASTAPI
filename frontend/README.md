# Frontend — CRUD FastAPI

Carpeta del **frontend**: HTML, CSS y JavaScript vanilla organizado con
arquitectura **MVC** (Modelo-Vista-Controlador).

> La documentación general del proyecto (backend, base de datos,
> comandos completos) está en el `README.md` de la **raíz**.

---

## Cómo ejecutarlo

Desde la **raíz del proyecto**:

```bash
python -m http.server 5000 --directory frontend
```

Abre **http://localhost:5000** en el navegador.

El frontend **no depende** de FastAPI para servirse; solo necesita el
backend corriendo en `http://localhost:8000` para mostrar y guardar datos
(ese es el valor de `src/configuration/config.js`).

---

## Estructura

```
frontend/
├── index.html                ← vista principal (sin onclick inline)
└── src/
    ├── configuration/
    │   ├── app.js            ← punto de entrada (bootstrap)
    │   └── config.js         ← API_BASE (URL del backend)
    ├── style/styles.css      ← estilos
    ├── middlewares/          ← funciones compartidas
    │   ├── helper-validator.js   → api() hace fetch() al backend
    │   └── toast-validator.js    → toastExito / toastError
    └── app/
        ├── products/         ← módulo de PRODUCTOS
        ├── countries/        ← módulo de PAÍSES
        └── barcodes/         ← módulo de CÓDIGOS DE BARRAS
```

Cada módulo tiene 3 archivos:

| Capa | Archivo | Responsabilidad |
|------|---------|-----------------|
| **Model** | `*.model.js` | Peticiones al backend (`fetch`), devuelve datos |
| **Controller** | `*.controller.js` | Valida, orquesta y pinta las tablas en el HTML |
| **Routes** | `*.routes.js` | Conecta botones/formularios con el controlador |

---

## Endpoints que consume

- **Productos:** `GET/POST /productos`, `GET/PUT/DELETE /productos/{id}`
- **Países:** `GET/POST /paises`, `DELETE /paises/{id}`
- **Códigos de barras:** `GET/POST /codigos_barras`, `DELETE /codigos_barras/{id}`

> Las respuestas GET son **arreglos posicionales**
> (`producto[0]`, `pais[1]`, `codigo[3]`): el orden de columnas lo define
> el backend y no debe cambiar sin actualizar los controllers.

---

## Documentación de cambios

Ver [DOCUMENTACION.MD](DOCUMENTACION.MD) para el detalle completo de la
reestructuración del frontend a MVC.
