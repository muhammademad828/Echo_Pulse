@echo off
chcp 65001 >nul
color 0A
cls

echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                                                               ║
echo ║         🌍 EcoPulse - Starting with MySQL (Port 3307) 🌍     ║
echo ║                                                               ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.
echo.

echo [1/5] Checking requirements...
echo.

where php >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ PHP not found!
    pause
    exit /b 1
)
echo ✅ PHP found

where mysql >nul 2>&1
if %errorlevel% neq 0 (
    echo ⚠️  MySQL command not found in PATH
    echo    Make sure MySQL is running on port 3307
) else (
    echo ✅ MySQL found
)
echo.

echo [2/5] Setting up environment...
cd backend

if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env
    php artisan key:generate
)
echo ✅ Environment configured
echo.

echo [3/5] Database Configuration
echo.
echo ⚠️  IMPORTANT: Make sure you have:
echo    1. MySQL running on port 3307
echo    2. Created database 'echo_pulse'
echo.
echo To create database, run in MySQL:
echo    CREATE DATABASE echo_pulse CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
echo.
pause

echo.
echo [4/5] Running migrations...
php artisan migrate --force
if %errorlevel% neq 0 (
    echo.
    echo ❌ Migration failed!
    echo.
    echo Please check:
    echo   1. MySQL is running on port 3307
    echo   2. Database 'echo_pulse' exists
    echo   3. Username and password are correct in .env
    echo.
    pause
    exit /b 1
)
echo ✅ Database migrated successfully
echo.

echo [5/5] Starting servers...
echo.
echo ✅ Backend setup complete!
echo ✅ Starting Laravel server on http://localhost:8000
echo.
echo 📝 Opening new window for frontend...
echo.

start "EcoPulse Frontend" cmd /k "cd ..\frontend && echo. && echo ✅ Starting Frontend server on http://localhost:3000 && echo. && echo 🌐 Open your browser and go to: http://localhost:3000 && echo. && php -S localhost:3000"

echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                                                               ║
echo ║                  🎉 EcoPulse is Starting! 🎉                 ║
echo ║                                                               ║
echo ║  Database: MySQL (Port 3307)                                  ║
echo ║  Backend:  http://localhost:8000                              ║
echo ║  Frontend: http://localhost:3000                              ║
echo ║                                                               ║
echo ║  ⚠️  Keep both windows open while using the app              ║
echo ║                                                               ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.
echo.
echo Starting backend server...
echo.

php artisan serve
