# Próximos Pasos: Despliegue y Gestión con Hostinger

Este documento detalla el flujo de trabajo recomendado para compilar, subir cambios y respaldar la base de datos de producción de la página web utilizando **FileZilla**.

---

## 🚀 1. Subir Cambios a Hostinger (Flujo de Despliegue)

Dado que decidimos **ofuscar el código del servidor** para proteger tu desarrollo antes de entregarlo a producción, el flujo para subir actualizaciones es el siguiente:

### Paso 1: Compilar y Ofuscar Localmente
1. Realiza todos los cambios y pruebas en la raíz del proyecto.
2. Ejecuta el archivo local `build_hostinger.bat`.
3. Esto generará o actualizará automáticamente la carpeta `/hostinger` en la raíz del proyecto. Esta carpeta contiene:
   * El backend optimizado con el servidor `server.js` **100% ofuscado**.
   * La subcarpeta `/dist` con el frontend de React compilado.
   * Los archivos de configuración necesarios (`package.json`, `.env`).

### Paso 2: Conectar FileZilla a Hostinger
1. Descarga e instala **[FileZilla Client](https://filezilla-project.org/)** en tu Windows.
2. Abre FileZilla y ve a **Archivo -> Gestor de Sitios -> Nuevo Sitio**.
3. Rellena los datos de tu cuenta FTP de Hostinger (los encuentras en tu panel de Hostinger -> **Archivos -> Cuentas FTP**):
   * **Servidor (Host)**: La IP o host del FTP (ej: `ftp.tu-dominio.com` o una IP).
   * **Puerto**: `21` (FTP clásico) o `22` (si es SFTP).
   * **Modo de acceso**: Normal.
   * **Usuario**: Tu usuario FTP de Hostinger.
   * **Contraseña**: La contraseña de tu cuenta FTP.
4. Presiona **Conectar**.

### Paso 3: Subir los Archivos Ofuscados
1. En el panel **izquierdo** (Local), navega hasta la carpeta `/hostinger` de tu proyecto.
2. En el panel **derecho** (Servidor remoto), navega hasta la carpeta raíz de tu sitio web (usualmente `public_html` o la carpeta asignada a tu subdominio).
3. Selecciona **todo el contenido dentro de tu carpeta `/hostinger` local** y arrástralo hacia el panel derecho.
4. FileZilla subirá y sobrescribirá automáticamente los archivos del servidor. ¡Tu sitio estará actualizado y protegido!

---

## 💾 2. Descargar / Respaldar la Base de Datos SQLite

Una de las mayores ventajas de usar **SQLite** es que la base de datos completa se almacena en un solo archivo físico en el servidor (`database.sqlite`).

Si tus clientes registran ventas, agregan productos o modifican la contabilidad directamente desde la página en producción, esos cambios se guardarán en el servidor. Para descargar la base de datos actual a tu computadora:

1. Conéctate a Hostinger mediante **FileZilla**.
2. En el panel **derecho** (Servidor remoto), busca el archivo llamado **`database.sqlite`** en la carpeta de la aplicación.
3. Haz clic derecho sobre él y selecciona **Descargar**.
4. ¡Listo! Ya tienes una copia exacta de toda la información real (productos, transacciones contables y clientes registrados) en tu PC local para hacer respaldos o probar con datos reales.

> [!CAUTION]
> **Cuidado al subir cambios**: Si realizas una subida completa desde tu PC hacia Hostinger, asegúrate de **NO** arrastrar el archivo `database.sqlite` local si no quieres sobrescribir y borrar los datos reales que tus usuarios o clientes ya han registrado en producción. Se recomienda agregar `database.sqlite` a la lista de archivos omitidos o simplemente no seleccionarlo al arrastrar las actualizaciones.
