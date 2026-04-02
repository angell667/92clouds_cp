@echo off
echo ============================================
echo   Home Nursing Portal - Setup Script
echo ============================================
echo.

echo [1/6] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js found: 
node --version
echo.

echo [2/6] Checking XAMPP MySQL...
if not exist "C:\xampp\mysql\bin\mysql.exe" (
    echo ERROR: XAMPP MySQL not found at C:\xampp\mysql\bin\mysql.exe
    echo Please install XAMPP from https://www.apachefriends.org/
    pause
    exit /b 1
)
echo XAMPP MySQL found!
echo.

echo [3/6] Creating database...
"C:\xampp\mysql\bin\mysql.exe" -u root -e "CREATE DATABASE IF NOT EXISTS home_nursing_portal;"
if errorlevel 1 (
    echo ERROR: Failed to create database. Is XAMPP MySQL running?
    echo Start XAMPP Control Panel and start MySQL service.
    pause
    exit /b 1
)
echo Database 'home_nursing_portal' created/verified!
echo.

echo [4/6] Installing dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo Dependencies installed!
echo.

echo [5/6] Running database migrations...
call npx prisma migrate dev --name init
if errorlevel 1 (
    echo ERROR: Failed to run migrations
    pause
    exit /b 1
)
echo Migrations applied!
echo.

echo [6/6] Seeding database with test data...
call npx prisma db seed
if errorlevel 1 (
    echo WARNING: Failed to seed database (may already be seeded)
)
echo Database seeded!
echo.

echo ============================================
echo   Setup Complete!
echo ============================================
echo.
echo Database: home_nursing_portal (MySQL via XAMPP)
echo Frontend: http://localhost:3000
echo.
echo Test Credentials:
echo   Email: john.doe@example.com
echo   Password: password123
echo.
echo Next Steps:
echo   - Run 'start-all.bat' to start both frontend and backend
echo   - Run 'start-frontend.bat' for frontend only
echo   - Run 'start-backend.bat' for backend API only
echo.
pause
