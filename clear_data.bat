@echo off
title AURA - Limpieza de Datos (Chats y Reportes)
cls
echo ========================================================
echo   ELIMINAR HISTORIAL DE CHATS Y REPORTES DE CAJA
echo ========================================================
echo.
echo Esta accion borrara de forma permanente:
echo  [x] Todos los hilos de conversacion de los usuarios
echo  [x] El historial completo de mensajes del asistente de IA
echo  [x] El cache de reportes financieros (cooldown de 7 dias)
echo  [x] El historial de promociones activas registradas
echo.
set /p confirm="Esta seguro de que desea continuar? (S/N) [Por defecto: N]: "

if /i "%confirm%"=="S" (
    echo.
    node clear_chats_reports.js
) else (
    echo.
    echo Operacion cancelada por el usuario.
)

echo.
pause
