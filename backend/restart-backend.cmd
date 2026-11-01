@echo off
setlocal
for /f "tokens=5" %%P in ('netstat -ano ^| findstr ":5001" ^| findstr "LISTENING"') do taskkill /PID %%P /F >nul 2>&1
cd /d "%~dp0"
start "ILPHOTEX Backend" /b node index.js > backend.log 2>&1
echo Backend restarted from %CD%
echo Log: %CD%\backend.log
