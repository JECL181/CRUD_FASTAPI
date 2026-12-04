/* ============================================================
   MODELO DE CÓDIGOS DE BARRAS
   Se encarga ÚNICAMENTE de pedir datos al BACKEND.
   No toca el HTML — eso lo hace el controller.
   ============================================================ */

/* NUEVO: Se importa la función api() desde los middlewares
   para no repetir el código de fetch() en cada módulo. */
import { api } from "../../middlewares/helper-validator.js";

/* NUEVO: Trae TODOS los códigos de barras (GET /codigos_barras) */
export async function obtenerCodigos() {
    return await api("/codigos_barras");
}

/* NUEVO: Crea un código de barras nuevo (POST /codigos_barras) */
export async function crearCodigo(datos) {
    return await api("/codigos_barras", "POST", datos);
}

/* NUEVO: Elimina un código de barras (DELETE /codigos_barras/{id}) */
export async function eliminarCodigo(id) {
    return await api("/codigos_barras/" + id, "DELETE");
}