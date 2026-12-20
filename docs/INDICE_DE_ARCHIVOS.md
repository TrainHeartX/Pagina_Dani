# Índice de Archivos y Mapa del Código

Guía lógica de los archivos del proyecto **Gano Excel US — Anderson Daniel Ballen**:

---

## 📂 Directorio Raíz
*   **[server.js](file:///server.js)**: Servidor de backend Express para auditorías IMAP/SMTP y llamadas de IA con SQLite.
*   **[package.json](file:///package.json)**: Declaración de dependencias y comandos npm.
*   **[start_dev.bat](file:///start_dev.bat)**: Inicialización local de backend + frontend.
*   **[start_web.bat](file:///start_web.bat)**: Inicialización y túnel público.
*   **[reset_db.bat](file:///reset_db.bat)**: Script batch para limpiar base de datos.
*   **[seed_products.js](file:///seed_products.js)**: Script de inicialización de catálogo.

---

## 📂 Directorio `src/`
*   **[src/main.jsx](file:///src/main.jsx)**: Punto de entrada React.
*   **[src/App.jsx](file:///src/App.jsx)**: Interfaz e interacciones principales del catálogo, contabilidad y panel de control.
*   **[src/index.css](file:///src/index.css)**: Sistema de estilos y tokens visuales.
*   **[src/services/db.js](file:///src/services/db.js)**: Enlace a las operaciones de la base de datos del backend y almacenamiento local.
*   **[src/data/products.js](file:///src/data/products.js)**: Definición del catálogo de productos y utilidades.
