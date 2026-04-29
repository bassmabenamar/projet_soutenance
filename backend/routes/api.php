<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\BookController;
use App\Http\Controllers\QcmController;
use App\Http\Controllers\TpController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\AdminController;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/
Route::post('/login',  [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| Protected Routes (require valid Sanctum token)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me',      [AuthController::class, 'me']);

    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index']);

    // Courses
    Route::get('/courses',                                             [CourseController::class, 'index']);
    Route::get('/courses/{slug}',                                      [CourseController::class, 'show']);
    Route::post('/courses/{courseId}/lessons/{lessonId}/complete',     [CourseController::class, 'completeLesson']);
    Route::get('/progress',                                            [CourseController::class, 'progress']);

    // Books
    Route::get('/books', [BookController::class, 'index']);

    // QCM
    Route::get('/qcm',           [QcmController::class, 'index']);
    Route::get('/qcm/results',   [QcmController::class, 'results']);
    Route::get('/qcm/{id}',      [QcmController::class, 'show']);
    Route::post('/qcm/submit',   [QcmController::class, 'submit']);

    // TP Exercises
    Route::get('/tp',      [TpController::class, 'index']);
    Route::get('/tp/{id}', [TpController::class, 'show']);

    /*
    |----------------------------------------------------------------------
    | Admin Routes
    |----------------------------------------------------------------------
    */
    Route::middleware('admin')->prefix('admin')->group(function () {
        Route::get('/stats',                       [AdminController::class, 'stats']);
        Route::get('/users',                       [AdminController::class, 'users']);
        Route::get('/analytics',                   [AdminController::class, 'analytics']);
        Route::post('/codes',                      [AdminController::class, 'generateCode']);
        Route::patch('/codes/{id}/revoke',         [AdminController::class, 'revokeCode']);
        Route::delete('/devices/{deviceId}',       [AdminController::class, 'removeDevice']);

        // Admin book management
        Route::post('/books',         [BookController::class, 'store']);
        Route::delete('/books/{id}',  [BookController::class, 'destroy']);
    });
});
