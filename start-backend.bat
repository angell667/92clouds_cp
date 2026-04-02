@echo off
title Home Nursing Portal - Backend API
cls
echo ============================================
echo   Starting Backend API (Next.js API Routes)
echo ============================================
echo.
echo API endpoints available at:
echo   http://localhost:3000/api/*
echo.
echo Available endpoints:
echo   POST   /api/auth/register
echo   POST   /api/auth/login
echo   POST   /api/auth/logout
echo   GET/POST /api/users
echo   GET/POST /api/jobs
echo   GET/POST /api/applications
echo   GET/POST /api/documents
echo   GET/POST /api/compliance
echo   GET/POST /api/interviews
echo   GET/POST /api/messages
echo   GET/POST /api/alerts
echo   GET/POST /api/saved-jobs
echo   GET/POST /api/notifications
echo   GET/POST /api/profiles
echo   GET/POST /api/companies
echo.
echo Press Ctrl+C to stop the server.
echo ============================================
echo.

call npm run dev

pause
