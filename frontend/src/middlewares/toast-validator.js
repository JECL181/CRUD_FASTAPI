/* ============================================================
   MIDDLEWARE: Toast (mensajes de éxito/error)
   Muestra notificaciones flotantes en la esquina
   superior derecha de la pantalla.
   ============================================================ */

/* NUEVO: Se movió desde app.js hasta aquí para separar
   los mensajes de la lógica de los formularios.
   temporizadorToast evita que varios mensajes se encimen:
   si llega otro, se borra el anterior. */
let temporizadorToast = null;

/* NUEVO: Función base que muestra el toast con el mensaje y tipo */
export function mostrarToast(mensaje, tipo) {
    const toast = document.getElementById("toast");
    toast.textContent = mensaje;
    toast.className = "toast " + tipo;
    toast.classList.remove("hidden");

    /* Borra el temporizador anterior (por si había otro toast) */
    clearTimeout(temporizadorToast);
    /* Oculta el toast después de 3 segundos */
    temporizadorToast = setTimeout(() => {
        toast.classList.add("hidden");
    }, 3000);
}

/* Atajo para mensajes de éxito (verde) */
export function toastExito(mensaje) {
    mostrarToast(mensaje, "exito");
}

/* Atajo para mensajes de error (rojo) */
export function toastError(mensaje) {
    mostrarToast(mensaje, "error");
}