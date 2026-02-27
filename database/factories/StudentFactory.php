<?php

namespace Database\Factories;

use App\Models\Student;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class StudentFactory extends Factory
{
    protected $model = Student::class;

    public function definition(): array
    {
        $genders = ['Male', 'Female'];
        $gender = $this->faker->randomElement($genders);
        $firstName = $this->faker->firstName($gender === 'Male' ? 'male' : 'female');
        $lastName = $this->faker->lastName();

        // Daftar kelas yang tersedia
        $classes = [
            'X RPL 1', 'X RPL 2', 'X TKJ 1', 'X TKJ 2', 'X MM 1', 'X MM 2',
            'XI RPL 1', 'XI RPL 2', 'XI TKJ 1', 'XI TKJ 2', 'XI MM 1', 'XI MM 2',
            'XII RPL 1', 'XII RPL 2', 'XII TKJ 1', 'XII TKJ 2', 'XII MM 1', 'XII MM 2'
        ];

        return [
            'name' => $firstName . ' ' . $lastName,
            'email' => strtolower($firstName . '.' . $lastName . '@example.com'),
            'gender' => $gender,
            'score' => $this->faker->numberBetween(60, 100),
            'photo' => 'https://randomuser.me/api/portraits/' . ($gender === 'Male' ? 'men' : 'women') . '/' . $this->faker->numberBetween(1, 99) . '.jpg',
            'nis' => '2024' . $this->faker->unique()->numberBetween(1000, 9999),
            'class' => $this->faker->randomElement($classes),
            'status' => $this->faker->randomElement(['Active', 'Active', 'Active', 'Inactive']), // 75% Active
            'address' => $this->faker->address(),
            'phone' => '08' . $this->faker->numberBetween(1000000000, 9999999999),
            'birth_date' => $this->faker->dateTimeBetween('2003-01-01', '2008-12-31')->format('Y-m-d'),
            'created_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
            'updated_at' => now(),
        ];
    }

    /**
     * Konfigurasi untuk siswa dengan nilai tinggi
     */
    public function highScore(): static
    {
        return $this->state(fn (array $attributes) => [
            'score' => $this->faker->numberBetween(90, 100),
        ]);
    }

    /**
     * Konfigurasi untuk siswa dengan nilai rendah
     */
    public function lowScore(): static
    {
        return $this->state(fn (array $attributes) => [
            'score' => $this->faker->numberBetween(60, 69),
        ]);
    }

    /**
     * Konfigurasi untuk siswa aktif
     */
    public function active(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'Active',
        ]);
    }

    /**
     * Konfigurasi untuk siswa perempuann
     */
    public function female(): static
    {
        return $this->state(fn (array $attributes) => [
            'gender' => 'Female',
            'photo' => 'https://randomuser.me/api/portraits/women/' . $this->faker->numberBetween(1, 99) . '.jpg',
        ]);
    }

    /**
     * Konfigurasi untuk siswa laki-laki
     */
    public function male(): static
    {
        return $this->state(fn (array $attributes) => [
            'gender' => 'Male',
            'photo' => 'https://randomuser.me/api/portraits/men/' . $this->faker->numberBetween(1, 99) . '.jpg',
        ]);
    }
}
