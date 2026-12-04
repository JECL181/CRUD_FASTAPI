/* ============================================================
   RUTAS / EVENTOS DE PAÍSES
   Conecta los BOTONES y FORMULARIOS del HTML
   con las funciones del controlador.
   ============================================================ */

/* NUEVO: Se importan las funciones del controlador
   que se ejecutarán cuando el usuario haga clic. */
import {
    guardarPais,
    eliminarPaisConfirmado,
    cargarPaises
} from "./countries.controller.js";

/* NUEVO: Se registran los eventos del módulo de países
   (antes usaban onclick="..." en el HTML). */
export function registrarEventosPaises() {
    /* Botón Guardar del formulario */
    document.getElementById("btn-guardar-pais")
        .addEventListener("click", guardarPais);

    /* Delegación de eventos para los botones Eliminar de cada fila
       (un solo escuchador en el tbody atiende todos los clics). */
    document.getElementById("tabla-paises").addEventListener("click", (evento) => {
        const boton = evento.target.closest("button");
        if (!boton) return; /* El clic no fue en un botón */

        if (boton.dataset.accion === "eliminar") {
            eliminarPaisConfirmado(boton.dataset.id);
        }
    });
}

/* NUEVO: Se reexporta cargarPaises para que app.js
   pueda llamarlo al iniciar y al cambiar de pestaña. */
export { cargarPaises };