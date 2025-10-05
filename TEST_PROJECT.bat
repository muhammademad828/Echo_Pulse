@echo off
chcp 65001 >nul
color 0B
cls

echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                                                               ║
echo ║           🧪 EcoPulse - Project Test & Verification 🧪       ║
echo ║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
echo.
echo.

echo [1/5] Checking PHP...
where php >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ PHP not found!
    pause
    exit /b 1
)
php -v | findstr /C:"PHP"
echo ✅ PHP found
echo.

echo [2/5] Checking Composer...
where composer >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Composer not found!
    pause
    exit /b 1
)
composer -V
echo ✅ Composer found
echo.

echo [3/5] Checking Backend files...
if not exist "backend\artisan" (
    echo ❌ Backend files missing!
    pause
    exit /b 1
)
echo ✅ Backend files exist
echo.

echo [4/5] Checking Frontend files...
if not exist "frontend\index.html" (
    echo ❌ Frontend files missing!
    pause
    exit /b 1
)
if not exist "frontend\style.css" (
    echo ❌ CSS file missing!
    pause
    exit /b 1
)
if not exist "frontend\script.js" (
    echo ❌ JavaScript file missing!
    pause
    exit /b 1
)
echo ✅ Frontend files exist
echo.

echo [5/5] Checking Database...
cd backend
if not exist "database\database.sqlite" (
    echo ⚠️  Creating database...
    type nul > database\database.sqlite
)
echo ✅ Database file exists
cd ..
echo.

echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                                                               ║
echo ║                  ✅ All Checks Passed! ✅                     ║
echo ║                                                               ║
echo ║  Your EcoPulse project is ready to run!                      ║
echo ║                                                               ║
echo ║  Next step: Run START_PROJECT.bat                            ║
echo ║                                                               ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.
echo.

pause
