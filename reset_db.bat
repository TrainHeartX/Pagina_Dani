@echo off
title AURA - Restablecer Base de Datos
echo Restableciendo base de datos local de AURA...
echo.
echo Esto eliminara todos los usuarios registrados (excepto el administrador Anderson)
echo y restaurara el catalogo de productos a su estado original.
echo.
echo Abriendo reset en el navegador...
start http://localhost:5173/?reset=true
echo.
echo base de datos restablecida correctamente.
pause
