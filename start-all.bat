@echo off
title Home Nursing Portal - All Services
cls
echo ============================================
echo   Starting Home Nursing Portal
echo   Frontend + Backend API
echo ============================================
echo.
echo Starting Next.js development server...
echo.
echo Services will be available at:
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:3000/api/*
echo.
echo Press Ctrl+C in the server window to stop.
echo ============================================
echo.

start "Home Nursing Portal - Frontend + Backend" cmd /k "title Home Nursing Portal && echo. && echo ============================================ && echo   Home Nursing Candidate Portal && echo   Frontend + Backend API && echo ============================================ && echo. && echo Starting server... && echo. && call npm run dev"

timeout /t 3 /nobreak >nul

echo Server started! Opening browser...
timeout /t 2 /nobreak >nul
start http://localhost:3000

echo.
echo ============================================
echo   Portal is running!
echo   Close the server window to stop.
echo ============================================
pause
