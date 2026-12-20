# Gano Excel US — Anderson Daniel Ballen (v1.3.0)

Plataforma premium de bienestar, bebidas saludables y oportunidad de negocio en EE. UU. con sistema de auditoría inteligente y consultor financiero de IA integrado.

---

## 🚀 Inicio Rápido

Para iniciar la plataforma web en modo desarrollo junto con el servidor de auditoría, ejecuta el script batch:
*   **[start_dev.bat](file:///start_dev.bat)**: Levanta el servidor local de desarrollo Vite y el backend de auditoría en paralelo.
*   **[start_web.bat](file:///start_web.bat)**: Levanta los servidores y expone el puerto para acceso externo temporal a través de túneles públicos.
*   **[reset_db.bat](file:///reset_db.bat)**: Reinicia la base de datos SQLite y LocalStorage a sus valores iniciales predeterminados de Gano Excel.

---

## 🛠️ Stack Tecnológico

*   **Frontend**: React 19, Vite, Tailwind CSS v4, Framer Motion, LocalStorage.
*   **Backend (Auditoría & IA)**: Node.js, Express, SQLite (base de datos relacional persistente), Nodemailer (SMTP), imap-simple (IMAP).

---

## 📋 Gestión y Credenciales de Prueba

*   **Administrador Principal**:
    *   *Usuario*: `Anderson`
    *   *Clave*: `2026`
*   **Administradores Secundarios**:
    *   *Usuarios*: `usu1`
    *   *Clave*: `123456`

---

## ⚙️ Auditoría de Catálogo y Consultor Financiero

El portal registra auditorías y modificaciones en el inventario. En caso de transacciones financieras, el backend integra consultas con la API de Google Gemini para brindar reportes automáticos de caja y asesoría de crecimiento a Anderson sobre el flujo del negocio.

