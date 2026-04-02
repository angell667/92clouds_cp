@echo off
title Home Nursing Portal - Main Menu
cls
color 0A
echo.
echo ============================================
echo    Home Nursing Candidate Portal
echo    Main Menu
echo ============================================
echo.
echo   1. Start All (Frontend + Backend)
echo   2. Start Frontend Only
echo   3. Start Backend API Only
echo   4. Database Management
echo   5. Open Prisma Studio (DB GUI)
echo   6. Run Setup
echo   7. Exit
echo.
echo ============================================
echo.

:menu_loop
set /p choice="Enter your choice (1-7): "

if "%choice%"=="1" goto start_all
if "%choice%"=="2" goto start_frontend
if "%choice%"=="3" goto start_backend
if "%choice%"=="4" goto db_management
if "%choice%"=="5" goto prisma_studio
if "%choice%"=="6" goto setup
if "%choice%"=="7" exit
echo Invalid choice! Please enter a number between 1 and 7.
goto menu_loop

:start_all
cls
echo Starting Home Nursing Portal...
echo.
start "Home Nursing Portal - Frontend + Backend" cmd /k "title Home Nursing Portal && echo Starting server... && call npm run dev"
timeout /t 3 /nobreak >nul
start http://localhost:3000
echo.
echo ============================================
echo   Portal started successfully!
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:3000/api
echo ============================================
echo.
echo Close the server window to stop.
pause
exit

:start_frontend
cls
echo Starting Frontend...
echo.
start "Home Nursing Portal - Frontend" cmd /k "title Frontend && echo Starting frontend... && call npm run dev"
timeout /t 3 /nobreak >nul
start http://localhost:3000
echo.
echo ============================================
echo   Frontend started!
echo   URL: http://localhost:3000
echo ============================================
echo.
echo Close the server window to stop.
pause
exit

:start_backend
cls
echo Starting Backend API...
echo.
start "Home Nursing Portal - Backend API" cmd /k "title Backend API && echo Starting backend API... && call npm run dev"
timeout /t 2 /nobreak >nul
echo.
echo ============================================
echo   Backend API started!
echo   URL: http://localhost:3000/api
echo ============================================
echo.
echo Close the server window to stop.
pause
exit

:db_management
call database-management.bat
goto menu_loop

:prisma_studio
cls
echo Starting Prisma Studio...
echo.
start "Prisma Studio - Database GUI" cmd /k "title Prisma Studio && echo Starting Prisma Studio... && call npx prisma studio"
timeout /t 4 /nobreak >nul
start http://localhost:5555
echo.
echo ============================================
echo   Prisma Studio started!
echo   URL: http://localhost:5555
echo ============================================
echo.
echo Close the Prisma Studio window to stop.
pause
exit

:setup
call setup.bat
goto menu_loop
