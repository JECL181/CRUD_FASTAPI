/* ============================================================
   RUTAS / EVENTOS DE CÓDIGOS DE BARRAS
   Conecta los BOTONES y FORMULARIOS del HTML
   con las funciones del controlador.
   ============================================================ */

/* NUEVO: Se importan las funciones del controlador
   que se ejecutarán cuando el usuario haga clic. */
import {
    guardarCodigo,
    eliminarCodigoConfirmado,
    cargarCodigos
} from "./barcodes.controller.js";

/* NUEVO: Se registran los eventos del módulo de códigos
   (antes usaban onclick="..." en el HTML). */
export function registrarEventosCodigos() {
    /* Botón Guardar del formulario */
    document.getElementById("btn-guardar-cod")
        .addEventListener("click", guardarCodigo);

    /* Delegación de eventos para los botones Eliminar de cada fila
       (un solo escuchador en el tbody atiende todos los clics). */
    document.getElementById("tabla-codigos").addEventListener("click", (evento) => {
        const boton = evento.target.closest("button");
        if (!boton) return; /* El clic no fue en un botón */

        if (boton.dataset.accion === "eliminar") {
            eliminarCodigoConfirmado(boton.dataset.id);
        }
    });
}

/* NUEVO: Se reexporta cargarCodigos para que app.js
   pueda llamarlo al iniciar y al cambiar de pestaña. */
export { cargarCodigos };