@echo off
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;%PATH%"
echo Starting WARDA Perfumes development server...
npm.cmd run dev -- --open
pause
