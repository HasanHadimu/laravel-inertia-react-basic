<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;

class PermissionSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [
            'view_students',
            'create_students',
            'edit_students',
            'delete_students',

            'view_teachers',
            'create_teachers',
            'edit_teachers',
            'delete_teachers',

            'view_classes',
            'create_classes',
            'edit_classes',
            'delete_classes',

            'view_schedule',
            'create_schedule',
            'edit_schedule',
            'delete_schedule',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate([
                'name' => $permission,
                'guard_name' => 'web'
            ]);
        }
    }
}
