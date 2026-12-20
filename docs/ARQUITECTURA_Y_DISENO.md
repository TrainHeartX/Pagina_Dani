# Arquitectura y Diseño Técnico

Este documento detalla la arquitectura de flujos de datos e integraciones de **Gano Excel US — Anderson Daniel Ballen**.

---

## 📐 Flujo General del Sistema

```mermaid
graph TD
    User([Usuario / Administrador]) <--> UI[Interfaz React - Gano Excel US]
    
    subgraph Frontend [React Application & State]
        UI <--> State[App State: Cart, Auth, Search, Filters, Accounting]
        State <--> DB[Servicio DB Local: db.js]
    end
    
    subgraph Persistence [SQLite Database]
        DB <--> Server[Express Server: server.js]
        Server <--> SQLite[(SQLite Database: database.sqlite)]
    end
    
    subgraph Backend_Services [Servidor de Auditoría & IA]
        Server -->|IMAP Check| GmailInbox[(Gmail Inbox)]
        Server -->|SMTP Alert| AdminMail[anderson@ganoexcel.com]
        Server -->|Gemini API| Gemini[Google Gemini AI]
    end
```

---

## 📡 Endpoints del Backend (`server.js`)

El servidor local corre en el puerto `3001` y expone los siguientes endpoints:

### 1. `POST /api/audit-change`
Encargado de auditar modificaciones hechas en el inventario.
*   **Payload**:
    ```json
    {
      "action": "update | delete | create",
      "productId": "id-del-producto",
      "productName": "Nombre Producto",
      "price": 30,
      "user": "usu1",
      "oldStock": 100,
      "newStock": 99
    }
    ```
*   **Comportamiento**:
    *   Si `newStock < oldStock` o se elimina un producto, calcula la variación de valor y realiza un escaneo IMAP en el correo oficial buscando notificaciones.
    *   Si no se detecta la confirmación de pago y la acción fue ejecutada por un administrador secundario (`usu1`), despacha una alerta SMTP al administrador principal Anderson.

### 2. `GET /api/products`
*   Retorna todos los productos guardados en la base de datos SQLite relacional.

### 3. `POST /api/ai/recommend`
*   Conexión con Gemini para brindar asesoría y recomendaciones sobre productos de bienestar o consultas contables exclusivas para Anderson.

