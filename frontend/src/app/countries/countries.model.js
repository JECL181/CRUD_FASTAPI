/* ============================================================
   MODELO DE PAÍSES
   Se encarga ÚNICAMENTE de pedir datos al BACKEND.
   No toca el HTML — eso lo hace el controller.
   ============================================================ */

/* NUEVO: Se importa la función api() desde los middlewares
   para no repetir el código de fetch() en cada módulo. */
import { api } from "../../middlewares/helper-validator.js";

/* NUEVO: Trae TODOS los países (GET /paises) */
export async function obtenerPaises() {
    return await api("/paises");
}

/* NUEVO: Crea un país nuevo (POST /paises) */
export async function crearPais(datos) {
    return await api("/paises", "POST", datos);
}

/* NUEVO: Elimina un país (DELETE /paises/{id}) */
export async function eliminarPais(id) {
    return await api("/paises/" + id, "DELETE");
}