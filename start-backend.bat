@echo off
color 0A
title CampusSphere Backend - Spring Boot Server
echo.
echo ==============================================================
echo        Starting CampusSphere Backend (Spring Boot)
echo ==============================================================
echo.
echo Setting up environment paths...
set PATH=C:\Tools\apache-maven-3.9.9\bin;C:\Program Files\MySQL\MySQL Server 8.0\bin;%PATH%

echo Verifying Maven...
where mvn >nul 2>&1
if %errorlevel% equ 0 (
    echo [✓] Maven found
    mvn -version | findstr /R "Apache Maven"
) else (
    echo [!] Maven not in PATH, will use Maven Wrapper
)

echo.
echo Verifying MySQL...
where mysql >nul 2>&1
if %errorlevel% equ 0 (
    echo [✓] MySQL found
    mysql -u root -pkarthik666 -e "SELECT 'MySQL Connected ✓' as Status;" 2>nul
) else (
    echo [!] MySQL not in PATH, backend will attempt auto-connect
)

echo.
echo Changing to backend directory...
cd /d "%~dp0backend"

echo Starting Spring Boot backend on port 8080...
echo Press Ctrl+C to stop
echo.

REM Try using Maven Wrapper first (more reliable)
echo Using Maven Wrapper...
call mvnw.cmd spring-boot:run

if %errorlevel% neq 0 (
    color 0C
    echo.
    echo [ERROR] Backend failed to start!
    echo Check the error messages above.
    echo.
    pause
    exit /b 1
)
