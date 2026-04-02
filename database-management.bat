@echo off
title Database Management
cls
echo ============================================
echo   Database Management Menu
echo ============================================
echo.
echo Select an option:
echo.
echo   1. Run new migration
echo   2. Reset database (WARNING: deletes all data)
echo   3. Re-seed database with test data
echo   4. Open Prisma Studio (Database GUI)
echo   5. Check migration status
echo   6. View database tables
echo   7. Back to main menu
echo.
echo ============================================
echo.

set /p choice="Enter your choice (1-7): "

if "%choice%"=="1" goto run_migration
if "%choice%"=="2" goto reset_db
if "%choice%"=="3" goto seed_db
if "%choice%"=="4" goto prisma_studio
if "%choice%"=="5" goto check_status
if "%choice%"=="6" goto view_tables
if "%choice%"=="7" goto main_menu
echo Invalid choice!
pause
goto main_menu

:run_migration
cls
echo ============================================
echo   Running Database Migration
echo ============================================
echo.
set /p migration_name="Enter migration name: "
call npx prisma migrate dev --name %migration_name%
echo.
echo Migration complete!
pause
goto main_menu

:reset_db
cls
echo ============================================
echo   WARNING: Reset Database
echo ============================================
echo.
echo This will DELETE ALL DATA in the database!
echo.
set /p confirm="Type 'YES' to confirm: "
if not "%confirm%"=="YES" (
    echo Operation cancelled.
    pause
    goto main_menu
)
call npx prisma migrate reset --force
call npx prisma db seed
echo.
echo Database reset and re-seeded!
pause
goto main_menu

:seed_db
cls
echo ============================================
echo   Seeding Database
echo ============================================
echo.
call npx prisma db seed
echo.
echo Database seeded with test data!
pause
goto main_menu

:prisma_studio
cls
echo ============================================
echo   Starting Prisma Studio
echo ============================================
echo.
echo Opening database GUI at http://localhost:5555
echo.
start "Prisma Studio" cmd /k "call npx prisma studio"
goto main_menu

:check_status
cls
echo ============================================
echo   Migration Status
echo ============================================
echo.
call npx prisma migrate status
echo.
pause
goto main_menu

:view_tables
cls
echo ============================================
echo   Database Tables
echo ============================================
echo.
"C:\xampp\mysql\bin\mysql.exe" -u root home_nursing_portal -e "SHOW TABLES; SELECT '---' as ''; SELECT CONCAT('Users: ', COUNT(*)) as '' FROM users; SELECT CONCAT('Jobs: ', COUNT(*)) as '' FROM jobs; SELECT CONCAT('Companies: ', COUNT(*)) as '' FROM companies; SELECT CONCAT('Applications: ', COUNT(*)) as '' FROM applications;"
echo.
pause
goto main_menu

:main_menu
cls
echo ============================================
echo   Home Nursing Portal
echo ============================================
echo.
echo Select an option:
echo.
echo   1. Start All Services (Frontend + Backend)
echo   2. Start Frontend Only
echo   3. Start Backend API Only
echo   4. Database Management
echo   5. Run Initial Setup
echo   6. Exit
echo.
echo ============================================
echo.

set /p choice="Enter your choice (1-6): "

if "%choice%"=="1" start start-all.bat & goto main_menu
if "%choice%"=="2" start start-frontend.bat & goto main_menu
if "%choice%"=="3" start start-backend.bat & goto main_menu
if "%choice%"=="4" call :db_menu
if "%choice%"=="5" call setup.bat & goto main_menu
if "%choice%"=="6" exit

:db_menu
cls
echo ============================================
echo   Database Management Menu
echo ============================================
echo.
echo Select an option:
echo.
echo   1. Run new migration
echo   2. Reset database (WARNING: deletes all data)
echo   3. Re-seed database with test data
echo   4. Open Prisma Studio (Database GUI)
echo   5. Check migration status
echo   6. View database tables
echo   7. Back to main menu
echo.
echo ============================================
echo.

set /p db_choice="Enter your choice (1-7): "

if "%db_choice%"=="1" goto run_migration
if "%db_choice%"=="2" goto reset_db
if "%db_choice%"=="3" goto seed_db
if "%db_choice%"=="4" goto prisma_studio
if "%db_choice%"=="5" goto check_status
if "%db_choice%"=="6" goto view_tables
if "%db_choice%"=="7" goto main_menu
echo Invalid choice!
pause
goto main_menu
