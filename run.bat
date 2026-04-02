@echo off
title Home Nursing Candidate Portal
cls
echo ============================================
echo   Home Nursing Candidate Portal
echo   Starting Frontend + Backend
echo ============================================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo [1/3] Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo.
        echo ERROR: Failed to install dependencies!
        pause
        exit /b 1
    )
    echo.
) else (
    echo [1/3] Dependencies already installed.
)

echo.
echo [2/3] Starting Backend API (Port 6000) and Frontend (Port 3000)...
echo.
echo Services will be available at:
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:6000/api/*
echo.
echo Press Ctrl+C to stop all servers.
echo ============================================
echo.

echo [3/3] Opening browser...
timeout /t 5 /nobreak >nul
start http://localhost:3000

call npm run dev:all

pause
