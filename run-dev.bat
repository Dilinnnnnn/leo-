@echo off
setlocal enabledelayedexpansion
set PATH=C:\Program Files\nodejs;%PATH%

echo Limpiando instalación anterior...
rmdir /s /q node_modules 2>nul
del /q package-lock.json 2>nul

echo.
echo Instalando dependencias...
call npm install

echo.
echo Iniciando servidor de desarrollo...
call npm run dev

pause
