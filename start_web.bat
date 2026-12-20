@echo off
cd /d "%~dp0"
title Reto 7 Dias (Version Nueva Awwwards) - Servidor Web Publico Expuesto

echo =======================================================================
echo   RETO DE BIENESTAR EN 7 DIAS — VERSION NUEVA (AWWWARDS CINEMA EDITION)
echo =======================================================================
echo.
echo [1/3] Iniciando servicio Backend (Express + SQLite) en puerto 3001...
start "Version Nueva - Backend API (3001)" /D "%~dp0" cmd /k "call npm run server"

echo.
echo [2/3] Iniciando servidor Frontend Vite (Version Nueva) en puerto 5173...
start "Version Nueva - Vite Frontend (5173)" /D "%~dp0" cmd /k "call npm run dev"

echo.
echo =======================================================================
echo              EXPOSICION DE PAGINA WEB A INTERNET (TUNEL)
echo =======================================================================
echo Seleccione el metodo para exponer la Version Nueva a Internet:
echo [1] Tunnelmole (Node.js - Recomendado y estable)
echo [2] Pinggy (SSH - Rapido, requiere OpenSSH)
echo [3] Localtunnel (Alternativo)
echo =======================================================================
echo.
set opcion=1
set /p opcion="Elija una opcion (1-3) y presione ENTER [Por defecto: 1]: "

if "%opcion%"=="2" (
    echo.
    echo Creando tunel publico con Pinggy hacia localhost:5173...
    ssh -T -p 443 -o StrictHostKeyChecking=no -R0:localhost:5173 qr@a.pinggy.io
) else if "%opcion%"=="3" (
    echo.
    echo Creando tunel publico con Localtunnel hacia localhost:5173...
    npx -y localtunnel --port 5173
) else (
    echo.
    echo Creando tunel publico con Tunnelmole hacia localhost:5173...
    echo (Nota: Si Safari en iPhone muestra aviso de privacidad, toca 'Mostrar detalles' -^> 'visitar este sitio web')
    npx -y tunnelmole@2.3.2 5173
)

pause
