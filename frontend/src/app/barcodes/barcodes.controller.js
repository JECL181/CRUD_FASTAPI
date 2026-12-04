/* ============================================================
   CONTROLADOR DE CÓDIGOS DE BARRAS
   Conecta el MODELO (datos del backend) con la VISTA (HTML).
   Lee los campos del formulario y pinta la tabla de códigos.
   ============================================================ */

/* NUEVO: Se importan las funciones del modelo (datos)
   y del middleware de toasts (mensajes). */
import {
    obtenerCodigos,
    crearCodigo,
    eliminarCodigo
} from "./barcodes.model.js";
import { toastExito, toastError } from "../../middlewares/toast-validator.js";

/* NUEVO: Registra un código de barras nuevo (POST) */
export async function guardarCodigo() {
    const idProducto = document.getElementById("cod-producto").value;
    const idPais = document.getElementById("cod-pais").value;
    const codigo = document.getElementById("cod-codigo").value.trim();

    /* Valida que ningún campo esté vacío */
    if (!idProducto || !idPais || !codigo) {
        toastError("Completa todos los campos.");
        return;
    }

    const datos = {
        id_producto: parseInt(idProducto),
        id_pais: parseInt(idPais),
        codigo: codigo,
    };

    try {
        await crearCodigo(datos);
        toastExito("Código de barras registrado.");
        document.getElementById("cod-producto").value = "";
        document.getElementById("cod-pais").value = "";
        document.getElementById("cod-codigo").value = "";
        cargarCodigos();
    } catch (error) {
        toastError(error.message);
    }
}

/* NUEVO: Elimina un código de barras tras confirmar con el usuario */
export async function eliminarCodigoConfirmado(id) {
    if (!confirm("¿Seguro que deseas eliminar este código?")) return;

    try {
        await eliminarCodigo(id);
        toastExito("Código eliminado.");
        cargarCodigos();
    } catch (error) {
        toastError(error.message);
    }
}

/* NUEVO: Carga y pinta la tabla de códigos de barras (VISTA) */
export async function cargarCodigos() {
    const tbody = document.getElementById("tabla-codigos");
    const vacio = document.getElementById("empty-codigos");

    try {
        const codigos = await obtenerCodigos();
        tbody.innerHTML = ""; /* Evita filas duplicadas */

        /* Muestra u oculta el mensaje "no hay códigos" */
        if (codigos.length === 0) {
            vacio.classList.add("visible");
        } else {
            vacio.classList.remove("visible");
        }

        /* Cada código = una fila en la tabla */
        codigos.forEach((codigo) => {
            const fila = document.createElement("tr");
            /* data-id se usa para que el routes elimine sin onclick */
            fila.innerHTML = `
                <td>${codigo[0]}</td>
                <td>${codigo[1]}</td>
                <td>${codigo[2]}</td>
                <td>${codigo[3]}</td>
                <td>
                    <div class="acciones">
                        <button class="btn btn-delete" data-accion="eliminar"
                            data-id="${codigo[0]}">Eliminar</button>
                    </div>
                </td>
            `;
            tbody.appendChild(fila);
        });
    } catch (error) {
        toastError("No se pudieron cargar los códigos: " + error.message);
    }
}