@echo off
title Gano Excel US - Gestor de Estado de IA
cls
echo ========================================================
echo        GESTOR DE INTELIGENCIA ARTIFICIAL (GEMINI)
echo ========================================================
echo.

:: Verificar si existe App.jsx
if not exist "src\App.jsx" (
    echo [ERROR] No se encontro el archivo src\App.jsx
    pause
    exit /b 1
)

:menu
cls
echo ========================================================
echo        GESTOR DE INTELIGENCIA ARTIFICIAL (GEMINI)
echo ========================================================
echo.

:: Obtener estado actual ejecutando Node en linea
for /f "tokens=*" %%i in ('node -e "const fs = require('fs'); const content = fs.readFileSync('src/App.jsx', 'utf8'); const match = content.match(/const ENABLE_AI\s*=\s*(true|false)/); console.log(match ? (match[1] === 'true' ? 'ACTIVO' : 'INACTIVO') : 'ERROR');"') do set ESTADO=%%i

if "%ESTADO%"=="ERROR" (
    echo [ERROR] No se pudo determinar el estado de la IA en src\App.jsx.
    echo Asegurate de que exista la linea: const ENABLE_AI = true; o false;
    pause
    exit /b 1
)

if "%ESTADO%"=="ACTIVO" (
    echo Estado Actual: [ HABILITADA ]
    echo El chatbot flotante y el asistente de catalogo estan activos.
) else (
    echo Estado Actual: [ DESHABILITADA ]
    echo Los accesos de IA muestran el aviso de 'Proximamente' al usuario.
)
echo.
echo ========================================================
echo  [1] Activar IA, Compilar y Cerrar
echo  [2] Desactivar IA, Compilar y Cerrar
echo  [3] Salir sin Cambios
echo ========================================================
echo.
set /p opcion="Selecciona una opcion (1-3): "

if "%opcion%"=="1" goto activar
if "%opcion%"=="2" goto desactivar
if "%opcion%"=="3" goto salir
goto menu

:activar
echo.
echo Activando IA en src\App.jsx...
node -e "const fs = require('fs'); const file = 'src/App.jsx'; let content = fs.readFileSync(file, 'utf8'); content = content.replace(/const ENABLE_AI\s*=\s*(true|false)/, 'const ENABLE_AI = true'); fs.writeFileSync(file, content, 'utf8');"
echo [OK] IA Habilitada.
echo.
echo Compilando frontend para produccion...
call npm run build
goto salir

:desactivar
echo.
echo Desactivando IA en src\App.jsx...
node -e "const fs = require('fs'); const file = 'src/App.jsx'; let content = fs.readFileSync(file, 'utf8'); content = content.replace(/const ENABLE_AI\s*=\s*(true|false)/, 'const ENABLE_AI = false'); fs.writeFileSync(file, content, 'utf8');"
echo [OK] IA Deshabilitada.
echo.
echo Compilando frontend para produccion...
call npm run build
goto salir

:salir
exit /b 0
