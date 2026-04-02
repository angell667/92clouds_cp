@echo off
title Prisma Studio - Database GUI
cls
echo ============================================
echo   Starting Prisma Studio (Database GUI)
echo ============================================
echo.
echo Open your browser at:
echo   http://localhost:5555
echo.
echo Press Ctrl+C to stop Prisma Studio.
echo ============================================
echo.

call npx prisma studio

pause
