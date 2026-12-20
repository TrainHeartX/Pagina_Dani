@echo off
cd /d "%~dp0"
title Reto 7 Dias (Version Nueva Awwwards) - Servidor de Desarrollo Local

echo =======================================================================
echo   RETO DE BIENESTAR EN 7 DIAS — VERSION NUEVA (AWWWARDS CINEMA EDITION)
echo =======================================================================
echo [1/2] Iniciando Backend API en puerto 3001...
start "Version Nueva - Backend API (3001)" /D "%~dp0" cmd /k "call npm run server"

echo.
echo [2/2] Iniciando servidor de desarrollo Vite (Frontend)...
call npm run dev
pause
