/* ============================================================
   MODELO DE PRODUCTOS
   Se encarga ÚNICAMENTE de pedir datos al BACKEND.
   No toca el HTML directamente — eso lo hace el controller.
   ============================================================ */

/* NUEVO: Se importa la función api() desde los middlewares
   para no repetir el código de fetch() en cada módulo. */
import { api } from "../../middlewares/helper-validator.js";

/* NUEVO: Trae TODOS los productos (GET /productos) */
export async function obtenerProductos() {
    return await api("/productos");
}

/* NUEVO: Crea un producto nuevo (POST /productos) */
export async function crearProducto(datos) {
    return await api("/productos", "POST", datos);
}

/* NUEVO: Modifica un producto existente (PUT /productos/{id}) */
export async function modificarProducto(id, datos) {
    return await api("/productos/" + id, "PUT", datos);
}

/* NUEVO: Elimina un producto (DELETE /productos/{id}) */
export async function eliminarProducto(id) {
    return await api("/productos/" + id, "DELETE");
}