/* ============================================================
   CONFIGURACIÓN DEL FRONTEND
   Aquí vive la configuración propia del frontend (puertos,
   URLs, etc.), separada de la lógica de la aplicación.
   ============================================================ */

/* NUEVO: URL base del Backend (FastAPI).
   El frontend y el backend corren en puertos INDEPENDIENTES:
   - Frontend: el puerto desde donde lo sirves (ej: 5000 o 8123)
   - Backend : http://localhost:8000

   Si alguna vez cambia la URL del backend (otro puerto, otro
   servidor, producción), solo hay que editarla AQUÍ en un lugar.
   Antes esta URL estaba escrita dentro de helper-validator.js. */
export const API_BASE = "http://localhost:8000";
