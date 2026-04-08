@echo off
color 0B
echo ==============================================================
echo        Starting CampusSphere React Frontend
echo ==============================================================
echo.
cd /d "%~dp0"
echo Starting Vite Dev Server...
echo.
call npm run dev
if %ERRORLEVEL% neq 0 (
    color 0C
    echo.
    echo Frontend failed to start! Make sure you ran 'npm install' first.
)
pause
