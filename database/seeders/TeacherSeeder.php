<?php

namespace Database\Seeders;

use App\Models\Teacher; // Ubah dari Teachers ke Teacher
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class TeacherSeeder extends Seeder // Ubah nama class dari TeacherSeeders ke TeacherSeeder
{
    public function run(): void
    {
        // Kosongkan tabel dulu (opsional)
        Teacher::truncate();

        $teachers = [
            [
                'name' => 'Dr. Ahmad Rizal',
                'email' => 'ahmad.rizal@example.com',
                'gender' => 'Male',
                'subject' => 'Mathematics',
                'experience_years' => 8,
                'photo' => 'https://randomuser.me/api/portraits/men/10.jpg',
                'nip' => '197503151998021001',
                'qualification' => 'S3 Mathematics',
                'phone' => '081234567801',
                'address' => 'Jl. Merdeka No. 45, Jakarta',
                'status' => 'Active',
                'join_date' => Carbon::create(2015, 7, 1),
            ],
            // ... data lainnya
        ];

        foreach ($teachers as $teacher) {
            Teacher::create($teacher);
        }
    }
}
