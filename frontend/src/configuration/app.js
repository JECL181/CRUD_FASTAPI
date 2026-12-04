/* ============================================================
   app.js — PUNTO DE ENTRADA (Bootstrap)
   Ya NO contiene la lógica de productos/países/códigos.
   Solo importa los módulos, registra eventos e inicia la app.
   ============================================================ */

/* NUEVO: En lugar de tener TODO el código aquí, ahora se
   importan las funciones desde cada módulo (MVC). */

/* Módulos: rutas registran botones, controlador carga tablas */
import { registrarEventosProductos, cargarProductos }
    from "../app/products/products.routes.js";
import { registrarEventosPaises, cargarPaises }
    from "../app/countries/countries.routes.js";
import { registrarEventosCodigos, cargarCodigos }
    from "../app/barcodes/barcodes.routes.js";

/* ---------- Navegación por pestañas ---------- */
function cambiarSeccion(nombre) {
    document.querySelectorAll(".tab").forEach((boton) => {
        boton.classList.toggle("active", boton.dataset.section === nombre);
    });  /*cambian el aspecto del botón/pestaña (para que se marque azul */

    document.querySelectorAll(".section").forEach((seccion) => {
        seccion.classList.toggle("active", seccion.id === "section-" + nombre);
    });

    /* Según la pestaña activada se recarga su tabla */
    if (nombre === "productos") {
        cargarProductos();
    } else if (nombre === "paises") {
        cargarPaises();
    } else if (nombre === "codigos") {
        cargarCodigos();
    }
}

/* NUEVO: Función que arranca toda la aplicación:
   conecta los botones de cada módulo y las pestañas. */
function iniciar() {
    registrarEventosProductos();
    registrarEventosPaises();
    registrarEventosCodigos();

    /* Pestañas: al hacer clic cambia la sección visible */
    document.querySelectorAll(".tab").forEach((boton) => {
        boton.addEventListener("click", () => cambiarSeccion(boton.dataset.section));
    });

    /* Carga inicial: la app se abre mostrando Productos */
    cargarProductos();
}

/* Se ejecuta al cargar el archivo */
iniciar();