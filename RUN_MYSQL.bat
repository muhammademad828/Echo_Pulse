@echo off
cd backend
if not exist ".env" copy .env.example .env
php artisan key:generate
php artisan migrate --force
start cmd /k "cd ..\frontend && php -S localhost:3000"
php artisan serve
