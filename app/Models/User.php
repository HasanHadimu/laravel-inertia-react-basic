<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    use Notifiable, HasRoles; // Tambahkan HasRoles trait

    protected $fillable = [
        'name', 'email', 'password',
    ];

    protected $hidden = [
        'password', 'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    // Helper untuk cek permission
    public function hasDirectPermission($permission)
    {
        return $this->permissions->contains('name', $permission);
    }

    // Ambil semua permission (dari role + direct)
    public function getAllPermissions()
    {
        $rolePermissions = $this->getPermissionsViaRoles();
        $directPermissions = $this->permissions;

        return $rolePermissions->merge($directPermissions)->unique('name');
    }
}
