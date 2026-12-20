@echo off
title Gano Excel US - Servidor Web Publico

echo =======================================================
echo Iniciando servicio de auditoria (Backend) en puerto 3001...
echo =======================================================
start "Gano Excel US Auditor Service" cmd /k "call npm run server"

echo.
echo =======================================================
echo Iniciando servidor local en una nueva ventana...
echo =======================================================
start "Gano Excel US - Servidor Vite" cmd /k "call npm run dev"

echo.
echo =======================================================
echo           AURA - EXPOSICION DE PAGINA WEB
echo =======================================================
echo Seleccione el metodo para exponer la pagina a Internet:
echo [1] Tunnelmole (Node.js - Recomendado y estable)
echo [2] Pinggy (SSH - Rapido, requiere OpenSSH)
echo [3] Localtunnel (Metodo anterior, puede fallar)
echo =======================================================
echo.
set opcion=1
set /p opcion="Elija una opcion (1-3) y presione ENTER [Por defecto: 1]: "

if "%opcion%"=="2" (
    echo.
    echo Creando tunel con Pinggy...
    ssh -T -p 443 -o StrictHostKeyChecking=no -R0:localhost:5173 qr@a.pinggy.io
) else if "%opcion%"=="3" (
    echo.
    echo Creando tunel con Localtunnel...
    npx -y localtunnel --port 5173
) else (
    echo.
    echo Creando tunel con Tunnelmole...
    echo (Nota: Si Safari en iPhone muestra aviso de privacidad, toca 'Mostrar detalles' -^> 'visitar este sitio web')
    npx -y tunnelmole@2.3.2 5173
)

pause


