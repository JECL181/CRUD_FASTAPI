/* ============================================================
   MIDDLEWARE: Helper de API
   Función "ayudante" para comunicarse con el BACKEND.
   Se encarga de hacer peticiones fetch() y devolver
   la respuesta convertida a JSON.
   ============================================================ */

/* NUEVO: Se movió la función api() desde app.js hasta aquí
   para separar la comunicación HTTP de la lógica de la vista.
   Así cualquier módulo puede importarla sin duplicar código. */

/* NUEVO: La URL base del Backend se movió a src/configuration/config.js
   para que la configuración del frontend esté en un solo lugar
   y sea fácil de cambiar sin tocar la lógica de las peticiones. */
import { API_BASE } from "../configuration/config.js";

export async function api(url, method = "GET", body = null) {
    /* Objeto con la configuración de la petición */
    const opciones = {
        method: method,
        headers: {}
    };

    /* Solo agrega el cuerpo si nos pasaron datos (POST, PUT) */
    if (body !== null) {
        opciones.body = JSON.stringify(body);
        /* Avisa al servidor que enviamos JSON, no texto plano */
        opciones.headers["Content-Type"] = "application/json";
    }

    const respuesta = await fetch(API_BASE + url, opciones);

    /* Si el servidor respondió con error (404, 500, etc.) lanza excepción */
    if (!respuesta.ok) {
        throw new Error("Error del servidor: " + respuesta.status);
    }

    /* Convierte la respuesta HTTP en datos de JavaScript */
    const data = await respuesta.json();
    return data;
}