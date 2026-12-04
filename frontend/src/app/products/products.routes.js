/* ============================================================
   RUTAS / EVENTOS DE PRODUCTOS
   Aquí se conectan los BOTONES y FORMULARIOS del HTML
   con las funciones del controlador.
   "Rutas" en el frontend = qué evento dispara qué función.
   ============================================================ */

/* NUEVO: Se importan las funciones del controlador
   que se ejecutarán cuando el usuario haga clic. */
import {
    guardarProducto,
    cancelarEdicion,
    editarProducto,
    eliminarProductoConfirmado,
    cargarProductos
} from "./products.controller.js";

/* NUEVO: Se registra el evento del botón "Guardar"
   (antes usaba onclick="guardarProducto()" en el HTML,
   ahora se escucha desde JavaScript — más ordenado). */
export function registrarEventosProductos() {
    /* Botón Guardar del formulario */
    document.getElementById("btn-guardar-prod")
        .addEventListener("click", guardarProducto);

    /* Botón Cancelar de la edición */
    document.getElementById("btn-cancelar-prod")
        .addEventListener("click", cancelarEdicion);

    /* Delegación de eventos: un SOLO escuchador en el tbody
       que atiende los clics de Editar/Eliminar de CUALQUIER fila
       (las filas se crean y destruyen al recargar la tabla,
       por eso no se puede asignar un botón por fila). */
    document.getElementById("tabla-productos").addEventListener("click", (evento) => {
        const boton = evento.target.closest("button");
        if (!boton) return; /* El clic no fue en un botón */

        const id = boton.dataset.id;

        if (boton.dataset.accion === "editar") {
            editarProducto(id, boton.dataset.nombre, boton.dataset.precio);
        } else if (boton.dataset.accion === "eliminar") {
            eliminarProductoConfirmado(id);
        }
    });
}

/* NUEVO: Se reexporta cargarProductos para que app.js
   pueda llamarlo al iniciar y al cambiar de pestaña. */
export { cargarProductos };