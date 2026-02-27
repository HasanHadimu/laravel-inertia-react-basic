<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('classes', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // Nama kelas, misal: X RPL 1
            $table->foreignId('teacher_id')->nullable()->constrained('teachers')->nullOnDelete(); // Wali kelas
            $table->string('academic_year'); // Tahun ajaran, misal: 2024/2025
            $table->string('room')->nullable(); // Ruangan
            $table->integer('capacity')->default(30); // Kapasitas maksimal siswa
            $table->enum('level', ['X', 'XI', 'XII'])->nullable(); // Tingkat kelas
            $table->string('major')->nullable(); // Jurusan, misal: RPL, TKJ, MM
            $table->text('description')->nullable(); // Deskripsi kelas
            $table->enum('status', ['Active', 'Inactive'])->default('Active'); // Status kelas
            $table->timestamps();

            // Index untuk memudahkan pencarian
            $table->index(['academic_year', 'level', 'major']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('classes');
    }
};
