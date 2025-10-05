@echo off
chcp 65001 >nul
color 0A
cls

echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                                                               ║
echo ║              🌍 EcoPulse - Project Launcher 🌍                ║
echo ║                                                               ║
echo ║        Real-time Air Quality Monitoring Platform              ║
echo ║                                                               ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.
echo.

echo [1/3] Checking requirements...
echo.

where php >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ PHP not found! Please install PHP 8.2 or higher.
    echo    Download from: https://www.php.net/downloads
    pause
    exit /b 1
)

where composer >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Composer not found! Please install Composer.
    echo    Download from: https://getcomposer.org/download/
    pause
    exit /b 1
)

echo ✅ PHP found
echo ✅ Composer found
echo.

echo [2/3] Setting up backend...
echo.

cd backend

if not exist "vendor" (
    echo Installing Laravel dependencies...
    call composer install
    if %errorlevel% neq 0 (
        echo ❌ Failed to install dependencies
        pause
        exit /b 1
    )
)

if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env
    php artisan key:generate
)

if not exist "database\database.sqlite" (
    echo Creating database...
    type nul > database\database.sqlite
)

echo Running migrations...
php artisan migrate --force
if %errorlevel% neq 0 (
    echo ⚠️  Migration warning - continuing...
)

echo.
echo [3/3] Starting servers...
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
echo ║                    🎉 EcoPulse is Starting! 🎉               ║
echo ║                                                               ║
echo ║  Backend:  http://localhost:8000                              ║
echo ║  Frontend: http://localhost:3000                              ║
echo ║                                                               ║
echo ║  📖 Check QUICK_START.txt for usage guide                    ║
echo ║                                                               ║
echo ║  ⚠️  Keep both windows open while using the app              ║
echo ║                                                               ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.
echo.
echo Starting backend server...
echo.

php artisan serve
