<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            // StudentSeeder::class, // Panggil dengan nama yang benar
            // TeacherSeeder::class, // Panggil dengan nama yang benar
            PermissionSeeder::class, // Panggil dengan nama yang benar
        ]);
    }
}
