<?php

namespace Database\Seeders;

use App\Models\Student;
use Illuminate\Database\Seeder;

class StudentSeeder extends Seeder
{
    public function run(): void
    {
        // Kosongkan tabel
        Student::truncate();

        // Data nama dan kelas contoh
        $firstNames = [
            'Male' => ['Budi', 'Andi', 'Rudi', 'Joko', 'Agus', 'Dedi', 'Eko', 'Hendra', 'Ivan', 'Kevin'],
            'Female' => ['Siti', 'Dewi', 'Rina', 'Ana', 'Maya', 'Nina', 'Putri', 'Wulan', 'Yuni', 'Zahra']
        ];

        $lastNames = ['Santoso', 'Wijaya', 'Kusuma', 'Pratama', 'Nugraha', 'Saputra', 'Hidayat', 'Rahman', 'Siregar', 'Nasution'];

        $classes = [
            'X RPL 1', 'X RPL 2', 'X TKJ 1', 'X TKJ 2', 'X MM 1', 'X MM 2',
            'XI RPL 1', 'XI RPL 2', 'XI TKJ 1', 'XI TKJ 2', 'XI MM 1', 'XI MM 2',
            'XII RPL 1', 'XII RPL 2', 'XII TKJ 1', 'XII TKJ 2', 'XII MM 1', 'XII MM 2'
        ];

        $students = [];

        for ($i = 1; $i <= 100; $i++) {
            // Tentukan gender (50:50)
            $gender = ($i % 2 == 0) ? 'Male' : 'Female';

            // Pilih nama
            $firstNameIndex = array_rand($firstNames[$gender]);
            $firstName = $firstNames[$gender][$firstNameIndex];
            $lastName = $lastNames[array_rand($lastNames)];

            // Tentukan status (80% Active)
            $status = ($i % 5 == 0) ? 'Inactive' : 'Active';

            // Pilih kelas
            $class = $classes[array_rand($classes)];

            // Generate nilai
            $score = rand(60, 100);

            // Generate NIS
            $nis = '2024' . str_pad($i, 4, '0', STR_PAD_LEFT);

            $students[] = [
                'name' => $firstName . ' ' . $lastName,
                'email' => strtolower($firstName . '.' . $lastName . $i . '@example.com'),
                'gender' => $gender,
                'score' => $score,
                'photo' => 'https://randomuser.me/api/portraits/' . ($gender == 'Male' ? 'men' : 'women') . '/' . rand(1, 99) . '.jpg',
                'nis' => $nis,
                'class' => $class,
                'status' => $status,
                'address' => 'Jl. Contoh No. ' . $i . ', Jakarta',
                'phone' => '0812' . rand(10000000, 99999999),
                'birth_date' => rand(2005, 2008) . '-' . rand(1, 12) . '-' . rand(1, 28),
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }

        // Insert 10 data pertama sebagai contoh (untuk efisiensi)
        $chunks = array_chunk($students, 10);
        foreach ($chunks as $chunk) {
            Student::insert($chunk);
        }

        $this->command->info('Berhasil membuat 100 data siswa!');
    }
}
