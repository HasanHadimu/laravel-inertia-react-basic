<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Classes extends Model
{
    use HasFactory;

    protected $table = 'classes';

    protected $fillable = [
        'name',
        'teacher_id',
        'academic_year',
        'room',
        'capacity',
        'description',
    ];

    protected $casts = [
        'capacity' => 'integer',
    ];

    /**
     * Get the teacher that owns the class.
     */
    public function teacher()
    {
        return $this->belongsTo(Teacher::class);
    }

    /**
     * Get the students for the class.
     * Note: Ini menggunakan relasi berdasarkan class (string), bukan class_id
     * Karena di tabel students menggunakan field 'class' (string)
     */
    public function students()
    {
        return $this->hasMany(Student::class, 'class', 'name');
    }

    /**
     * Get the schedules for the class.
     */
    public function schedules()
    {
        return $this->hasMany(Schedule::class, 'class_id');
    }
}
