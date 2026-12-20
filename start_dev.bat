@echo off
title AURA - Servidor de Desarrollo

echo =======================================================
echo Iniciando el servicio de auditoria (Backend) en puerto 3001...
echo =======================================================
start "AURA Auditor Service" cmd /k "call npm run server"

echo.
echo =======================================================
echo Iniciando el servidor de desarrollo Vite (Frontend)...
echo =======================================================
call npm run dev
pause
