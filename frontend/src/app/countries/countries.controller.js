/* ============================================================
   CONTROLADOR DE PAÍSES
   Conecta el MODELO (datos del backend) con la VISTA (HTML).
   Lee los campos del formulario y pinta la tabla de países.
   ============================================================ */

/* NUEVO: Se importan las funciones del modelo (datos)
   y del middleware de toasts (mensajes). */
import {
    obtenerPaises,
    crearPais,
    eliminarPais
} from "./countries.model.js";
import { toastExito, toastError } from "../../middlewares/toast-validator.js";

/* NUEVO: Registra un país nuevo (POST) */
export async function guardarPais() {
    const nombre = document.getElementById("pais-nombre").value.trim();

    /* Valida que el nombre no esté vacío */
    if (!nombre) {
        toastError("Escribe el nombre del país.");
        return;
    }

    const datos = { nombre_pais: nombre };

    try {
        await crearPais(datos);
        toastExito("País registrado correctamente.");
        document.getElementById("pais-nombre").value = "";
        cargarPaises();
    } catch (error) {
        toastError(error.message);
    }
}

/* NUEVO: Elimina un país tras confirmar con el usuario */
export async function eliminarPaisConfirmado(id) {
    if (!confirm("¿Seguro que deseas eliminar este país?")) return;

    try {
        await eliminarPais(id);
        toastExito("País eliminado.");
        cargarPaises();
    } catch (error) {
        toastError(error.message);
    }
}

/* NUEVO: Carga y pinta la tabla de países (VISTA) */
export async function cargarPaises() {
    const tbody = document.getElementById("tabla-paises");
    const vacio = document.getElementById("empty-paises");

    try {
        const paises = await obtenerPaises();
        tbody.innerHTML = ""; /* Evita filas duplicadas */

        /* Muestra u oculta el mensaje "no hay países" */
        if (paises.length === 0) {
            vacio.classList.add("visible");
        } else {
            vacio.classList.remove("visible");
        }

        /* Cada país = una fila en la tabla */
        paises.forEach((pais) => {
            const fila = document.createElement("tr");
            /* data-id se usa para que el routes elimine sin onclick */
            fila.innerHTML = `
                <td>${pais[0]}</td>
                <td>${pais[1]}</td>
                <td>
                    <div class="acciones">
                        <button class="btn btn-delete" data-accion="eliminar"
                            data-id="${pais[0]}">Eliminar</button>
                    </div>
                </td>
            `;
            tbody.appendChild(fila);
        });
    } catch (error) {
        toastError("No se pudieron cargar los países: " + error.message);
    }
}