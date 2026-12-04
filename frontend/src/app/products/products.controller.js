/* ============================================================
   CONTROLADOR DE PRODUCTOS
   Conecta el MODELO (datos del backend) con la VISTA (HTML).
   Es el que lee/escribe en los campos del formulario
   y pinta las filas de la tabla.
   ============================================================ */

/* NUEVO: Se importan las funciones del modelo (datos)
   y del middleware de toasts (mensajes). */
import {
    obtenerProductos,
    crearProducto,
    modificarProducto,
    eliminarProducto
} from "./products.model.js";
import { toastExito, toastError } from "../../middlewares/toast-validator.js";

/* ---------- Funciones auxiliares del formulario ---------- */

/* Devuelve el id del producto que se está editando (vacío si es nuevo) */
function idProductoEdicion() {
    return document.getElementById("prod-id").value;
}

/* Limpia el formulario y lo deja en modo "Registrar" */
export function limpiarFormProducto() {
    document.getElementById("prod-id").value = "";
    document.getElementById("prod-nombre").value = "";
    document.getElementById("prod-precio").value = "";
    document.getElementById("form-productos-title").textContent = "Registrar Producto";
    document.getElementById("btn-cancelar-prod").classList.add("hidden");
}

/* Rellena el formulario con los datos del producto a editar */
export function editarProducto(id, nombre, precio) {
    document.getElementById("prod-id").value = id;
    document.getElementById("prod-nombre").value = nombre;
    document.getElementById("prod-precio").value = precio;
    document.getElementById("form-productos-title").textContent = "Editar Producto";
    document.getElementById("btn-cancelar-prod").classList.remove("hidden");
}

/* Cancela la edición y vuelve al modo registro */
export function cancelarEdicion() {
    limpiarFormProducto();
}

/* ---------- Acciones (CRUD) ---------- */

/* CREA o MODIFICA un producto según si el campo id tiene valor */
export async function guardarProducto() {
    const nombre = document.getElementById("prod-nombre").value.trim();
    const precio = document.getElementById("prod-precio").value;
    const id = idProductoEdicion();

    /* Valida que no falten datos */
    if (!nombre || precio === "") {
        toastError("Completa todos los campos.");
        return;
    }

    const datos = { nombre: nombre, precio: parseFloat(precio) };

    try {
        if (id) {
            /* Si hay id → modifica */
            await modificarProducto(id, datos);
            toastExito("Producto modificado correctamente.");
        } else {
            /* Si no hay id → crea nuevo */
            await crearProducto(datos);
            toastExito("Producto registrado correctamente.");
        }
        limpiarFormProducto();
        cargarProductos();
    } catch (error) {
        toastError(error.message);
    }
}

/* Elimina un producto tras confirmar con el usuario */
export async function eliminarProductoConfirmado(id) {
    if (!confirm("¿Seguro que deseas eliminar este producto?")) return;

    try {
        await eliminarProducto(id);
        toastExito("Producto eliminado.");
        cargarProductos();
    } catch (error) {
        toastError(error.message);
    }
}

/* ---------- Carga y pintado de la tabla (VISTA) ---------- */

export async function cargarProductos() {
    const tbody = document.getElementById("tabla-productos");
    const mensaje = document.getElementById("empty-productos");

    try {
        const productos = await obtenerProductos();
        tbody.innerHTML = ""; /* Evita que las filas se dupliquen */

        /* Muestra u oculta el mensaje "no hay productos" */
        if (productos.length === 0) {
            mensaje.classList.add("visible");
        } else {
            mensaje.classList.remove("visible");
        }

        /* Cada producto = una fila en la tabla */
        productos.forEach((producto) => {
            const fila = document.createElement("tr");
            /* data-id y data-nombre se usan después para editar/eliminar
               sin necesidad de onclick en el HTML */
            fila.innerHTML = `
                <td>${producto[0]}</td>
                <td>${producto[1]}</td>
                <td>$${Number(producto[2]).toFixed(2)}</td>
                <td>
                    <div class="acciones">
                        <button class="btn btn-edit" data-accion="editar"
                            data-id="${producto[0]}"
                            data-nombre="${producto[1]}"
                            data-precio="${producto[2]}">Editar</button>
                        <button class="btn btn-delete" data-accion="eliminar"
                            data-id="${producto[0]}">Eliminar</button>
                    </div>
                </td>
            `;
            tbody.appendChild(fila);
        });
    } catch (error) {
        toastError("No se pudieron cargar los productos: " + error.message);
    }
}