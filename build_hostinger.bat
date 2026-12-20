@echo off
title Gano Excel US - Compilador para Hostinger
echo ========================================================
echo        COMPILANDO PROYECTO PARA HOSTINGER
echo ========================================================
echo.

:: 1. Crear o vaciar la carpeta temporal 'hostinger' en la raiz
echo [1/6] Preparando directorios de destino...
if exist "hostinger" (
    rmdir /s /q "hostinger"
)
mkdir "hostinger"

:: 2. Compilar el Frontend con Vite
echo.
echo [2/6] Compilando frontend de React (Vite)...
call npm run build

:: 3. Mover la carpeta compilada 'dist' dentro de 'hostinger'
echo.
echo [3/6] Moviendo assets compilados de React a la carpeta de Hostinger...
if exist "dist" (
    move "dist" "hostinger\"
) else (
    echo ERROR: No se genero la carpeta dist. Revisa la compilacion del frontend.
    pause
    exit /b 1
)

:: 4. Copiar archivos necesarios para el Servidor Backend
echo.
echo [4/6] Copiando archivos de base de datos, configuracion y servidor...
copy "server.js" "hostinger\server.js" /y >nul
copy "package.json" "hostinger\package.json" /y >nul
copy "package-lock.json" "hostinger\package-lock.json" /y >nul
copy "database.sqlite" "hostinger\database.sqlite" /y >nul
copy "products.json" "hostinger\products.json" /y >nul
copy "accounting.json" "hostinger\accounting.json" /y >nul

:: Sanitizar el script de compilacion en package.json de producción para que Hostinger no intente compilar Vite
call node -e "const fs = require('fs'); const p = JSON.parse(fs.readFileSync('hostinger/package.json', 'utf8')); p.scripts.build = 'echo Frontend pre-compilado en local'; fs.writeFileSync('hostinger/package.json', JSON.stringify(p, null, 2), 'utf8');"

:: 5. Ofuscar el archivo server.js dentro de la carpeta hostinger
echo.
echo [5/6] Ofuscando codigo fuente de Node.js en Hostinger...
call npx javascript-obfuscator "hostinger\server.js" --output "hostinger\server.js" --compact true --self-defending false --control-flow-flattening true --control-flow-flattening-threshold 0.75 --dead-code-injection true --dead-code-injection-threshold 0.4 --string-array true --string-array-encoding "base64" --string-array-threshold 0.75 --transform-object-keys true

:: 6. Comprimir la carpeta hostinger a un archivo ZIP
echo.
echo [6/6] Comprimiendo archivos en hostinger.zip...
if exist "hostinger.zip" (
    del "hostinger.zip" /f /q >nul
)
call powershell -Command "Compress-Archive -Path 'hostinger\*' -DestinationPath 'hostinger.zip' -Force"

echo.
echo ========================================================
echo     ¡COMPILACION Y COMPRESION FINALIZADAS!
echo ========================================================
echo El archivo 'hostinger.zip' esta listo en la raiz del proyecto.
echo.
pause
