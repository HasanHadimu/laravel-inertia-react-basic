<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\RolePermissionController;
use App\Http\Controllers\StudentsController;
use App\Http\Controllers\TeachersController;
use App\Http\Controllers\ClassesController;
use App\Http\Controllers\ScheduleController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return redirect()->route('login');
});
Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth'])
    ->name('dashboard');
// Route logout manual
Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');
Route::resource('students', StudentsController::class);
Route::resource('teachers', TeachersController::class);
Route::resource('classes', ClassesController::class);
Route::resource('schedule', ScheduleController::class);
Route::middleware(['auth'])->group(function () {
    Route::resource('roles', RolePermissionController::class);
    Route::get('permissions/create', [RolePermissionController::class, 'permissionCreate'])->name('permissions.create');
    Route::post('permissions', [RolePermissionController::class, 'permissionStore'])->name('permissions.store');
    Route::get('permissions/{id}', [RolePermissionController::class, 'permissionShow'])->name('permissions.show');
    Route::get('permissions/{id}/edit', [RolePermissionController::class, 'permissionEdit'])->name('permissions.edit');
    Route::put('permissions/{id}', [RolePermissionController::class, 'permissionUpdate'])->name('permissions.update');
    Route::delete('permissions/{id}', [RolePermissionController::class, 'permissionDestroy'])->name('permissions.destroy');
    Route::get('permissions', [RolePermissionController::class, 'permissionIndex'])->name('permissions.index');
    });


require __DIR__ . '/auth.php';
