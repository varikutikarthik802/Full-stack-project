@echo off
color 0B
title CampusSphere Frontend - Vite Dev Server
echo.
echo ==============================================================
echo        Starting CampusSphere Frontend (Vite)
echo ==============================================================
echo.

echo Changing to project directory...
cd /d "%~dp0"

echo Verifying npm...
where npm >nul 2>&1
if %errorlevel% neq 0 (
    color 0C
    echo [ERROR] npm not found! Please install Node.js first
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo [✓] npm found
npm --version | findstr /R "^[0-9]"

echo.
echo Frontend will be available at: http://localhost:5173
echo Backend proxy configured for: http://localhost:8080
echo.
echo Starting Vite development server...
echo Press Ctrl+C to stop
echo.

call npm run dev

if %errorlevel% neq 0 (
    color 0C
    echo.
    echo [ERROR] Frontend failed to start!
    echo Make sure you ran 'npm install' first
    echo.
    pause
    exit /b 1
)
