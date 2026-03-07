<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\StudentsController;
use App\Http\Controllers\TeachersController;
use App\Http\Controllers\ClassesController;
use App\Http\Controllers\ScheduleController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\UserPermissionController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect()->route('login');
});

Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth'])
    ->name('dashboard');

Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

// Resource routes
Route::resource('students', StudentsController::class);
Route::resource('teachers', TeachersController::class);
Route::resource('classes', ClassesController::class);
Route::resource('schedule', ScheduleController::class);

// Role routes (DINAMIS)
Route::middleware(['auth'])->group(function () {
    Route::resource('roles', RoleController::class);
    Route::get('roles/{id}/permissions', [RoleController::class, 'permissions'])
        ->name('roles.permissions');
});

Route::post('roles/{id}/assign-users', [RoleController::class, 'assignUsers'])
    ->name('roles.assign-users');

// Permission routes (DINAMIS)
Route::middleware(['auth'])->group(function () {
    Route::resource('permissions', PermissionController::class);
});

// User Permissions routes
Route::middleware(['auth'])->group(function () {
    Route::get('users/{id}/permissions', [UserPermissionController::class, 'index'])
        ->name('users.permissions');
    Route::put('users/{id}/permissions', [UserPermissionController::class, 'update'])
        ->name('users.permissions.update');
    Route::get('users/{id}/effective-permissions', [UserPermissionController::class, 'effectivePermissions'])
        ->name('users.effective-permissions');
});

Route::resource('users', UserController::class)->only(['index']);

require __DIR__ . '/auth.php';
