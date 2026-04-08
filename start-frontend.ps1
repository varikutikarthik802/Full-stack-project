# CampusSphere Frontend Startup Script
# This script starts the Vite development server

Write-Host "========================================" -ForegroundColor Green
Write-Host "Starting CampusSphere Frontend" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Check if npm is available
Write-Host "Checking npm installation..." -ForegroundColor Cyan
if (Get-Command npm -ErrorAction SilentlyContinue) {
    npm -v | ForEach-Object { Write-Host "npm version: $_" -ForegroundColor Green }
} else {
    Write-Host "✗ npm not found! Please install Node.js" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Starting Vite dev server..." -ForegroundColor Cyan
Write-Host "Frontend will be available at: http://localhost:5173" -ForegroundColor Yellow
Write-Host "Backend proxy configured for: http://localhost:8080" -ForegroundColor Yellow
Write-Host "Press Ctrl+C to stop" -ForegroundColor Yellow
Write-Host ""

# Change to project root
Set-Location "c:\FSAD PROJECT"

# Start npm dev server
npm run dev
