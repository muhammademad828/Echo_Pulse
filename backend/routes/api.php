<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\AirQualityController;
use App\Http\Controllers\FavoriteCityController;
use App\Http\Controllers\ChatController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Public air quality routes (no auth required)
Route::get('/air-quality', [AirQualityController::class, 'getAirQuality']);
Route::post('/air-quality/multiple', [AirQualityController::class, 'getMultipleLocations']);

// Public chat route (no auth required, but saves if authenticated)
Route::post('/chat', [ChatController::class, 'sendMessage']);

// Protected routes (require authentication)
Route::middleware('auth:sanctum')->group(function () {
    // Auth routes
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
    Route::put('/user/profile', [AuthController::class, 'updateProfile']);

    // Favorite cities routes
    Route::get('/favorites', [FavoriteCityController::class, 'index']);
    Route::post('/favorites', [FavoriteCityController::class, 'store']);
    Route::delete('/favorites/{id}', [FavoriteCityController::class, 'destroy']);

    // Air quality history
    Route::get('/air-quality/history', [AirQualityController::class, 'getHistory']);

    // Chat history
    Route::get('/chat/history', [ChatController::class, 'getHistory']);
});
