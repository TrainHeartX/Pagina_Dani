# Guía para el Asistente de IA (Programación y Mantenimiento)

Directrices de desarrollo y patrones arquitectónicos para futuras modificaciones.

---

## 🔒 Reglas Críticas de Seguridad
1.  **Censura de Credenciales**: Nunca expongas las claves de aplicación ni contraseñas reales en manuales públicos, changelogs o documentación pública del repositorio.
2.  **Soporte Multi-Usuario**: Siempre mantén la separación de lógica entre el administrador principal (`Anderson`) y los secundarios (`usu1`).

---

## 🛠️ Pautas del Código
*   **Frontend-Backend**: Toda modificación del catálogo debe notificar al backend Express (`POST http://localhost:3001/api/audit-change`) enviando la variación y los datos del producto para que se efectúe la auditoría del pago.
*   **Versionado**: Al usar el comando `actualizar version`, el agente `Documentador` debe actualizar atómicamente la versión en `package.json`, añadir los registros correspondientes al final del changelog y reiniciar el archivo `DEV.md` para el próximo ciclo.

