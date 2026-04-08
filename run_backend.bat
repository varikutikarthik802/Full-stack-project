@echo off
color 0A
echo ==============================================================
echo        Starting CampusSphere Spring Boot Backend
echo ==============================================================
echo.
cd /d "%~dp0backend"
echo Compiling and running Spring Boot project on port 8080...
echo Ensure MySQL is running with root password: Karthik666
echo.
call mvnw.cmd spring-boot:run
if %ERRORLEVEL% neq 0 (
    color 0C
    echo.
    echo Backend failed to start! Check the error logs above.
)
pause
