# CampusSphere Backend Startup Script
# This script sets up the environment and starts the Spring Boot backend

Write-Host "========================================" -ForegroundColor Green
Write-Host "Starting CampusSphere Backend" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Add Maven and MySQL to PATH for this session
$env:Path = "C:\Tools\apache-maven-3.9.9\bin;C:\Program Files\MySQL\MySQL Server 8.0\bin;$env:Path"

# Check if Maven is available
Write-Host "Checking Maven installation..." -ForegroundColor Cyan
if (Get-Command mvn -ErrorAction SilentlyContinue) {
    mvn -version | Select-Object -First 1
    Write-Host "✓ Maven found" -ForegroundColor Green
} else {
    Write-Host "✗ Maven not found, trying Maven Wrapper instead..." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Checking MySQL connection..." -ForegroundColor Cyan
try {
    $env:Path += ";C:\Program Files\MySQL\MySQL Server 8.0\bin"
    mysql -u root -pkarthik666 -e "SELECT 'MySQL Connected ✓' as Status;" 2>$null
} catch {
    Write-Host "⚠ MySQL connection warning (will try to auto-create/update)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Starting Spring Boot backend on port 8080..." -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop" -ForegroundColor Yellow
Write-Host ""

# Change to backend directory
Set-Location "c:\FSAD PROJECT\backend"

# Try Maven first, fall back to Maven Wrapper
if (Get-Command mvn -ErrorAction SilentlyContinue) {
    Write-Host "Using global Maven..." -ForegroundColor Green
    mvn spring-boot:run
} else {
    Write-Host "Using Maven Wrapper..." -ForegroundColor Green
    .\mvnw.cmd spring-boot:run
}
