# Changelog: Gano Excel US — Anderson Daniel Ballen | Bebidas & Bienestar

Historial de cambios y características implementadas en el desarrollo de la plataforma web.

---

## [1.3.0] - 2026-07-20
### Añadido
- **Internacionalización Integral (ES / EN)**: Implementación de traducción dinámica completa en Hero, Testimonios, sección Oportunidad de Negocio y banner de contacto de WhatsApp.
- **Catálogo Oficial 2026**: Integración de 17 productos y 3 ESPs con precios oficiales, puntos PV/CV y SKUs.
- **Guía de Bienestar**: Sección interactiva de folletos con reproductor de audio Text-to-Speech (TTS) nativo y bilingüe.

## [1.1.0] - 2026-07-11
### Añadido
- **Rebranding y Tema Orgánico**: Transición total a colores crema y diseño de portal de bienestar corporativo.
- **Auto-Sembrado de Inventario (Self-healing)**: Base de datos SQLite inicializada y poblada automáticamente al arrancar la app.
- **Contabilidad en USD**: Panel administrativo para Anderson con control de transacciones en dólares estadounidenses.
- **Asistencia IA Gemini**: Reportes de caja automatizados y chat de crecimiento empresarial personalizado para Anderson.

## [1.0.0] - 2026-07-09
### Añadido
- **Autenticación con Google Sign-In Real**: Integración del script oficial de Google Identity, decodificación nativa de tokens JWT y flujo de personalización de nombre de usuario en primer acceso.
- **Panel de Gestión de Usuarios para Anderson**: Panel de control CRUD protegido para auditar, editar roles e información, o eliminar cuentas de usuario.
- **Dashboard de Perfil del Cliente**: Vista interactiva para modificar el número celular de contacto, subir imágenes de avatar (Base64), listar favoritos y carrito.
- **Optimización Móvil**: Barra de navegación móvil inferior de estilo app nativa para accesos directos rápidos.
- **Migración Relacional (SQLite)**: Base de datos estructurada `database.sqlite`.

## [0.01-beta] - 2026-07-02
### Añadido
- **Servicio de Auditoría de Inventario**: Servidor Express para validación en caliente de correos de pago por IMAP y alertas SMTP al administrador superior Anderson (anderson@ganoexcel.com) ante discrepancias de stock.
- **Administradores Secundarios**: Añadidas las cuentas simuladas `usu1` (clave: `123456`) cuyas modificaciones de catálogo gatillan los controles.
- **Automatización**: Ejecución paralela integrada en scripts `start_dev.bat` y `start_web.bat`.

