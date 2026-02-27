<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'email',
        'gender',
        'score',
        'photo',
        'nis',
        'class', // Ini adalah field class (string), bukan class_id
        'status',
        'address',
        'phone',
        'birth_date',
    ];

    protected $casts = [
        'birth_date' => 'date',
        'score' => 'integer',
    ];

    /**
     * Scope untuk filter siswa aktif
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'Active');
    }

    /**
     * Scope untuk filter berdasarkan gender
     */
    public function scopeGender($query, $gender)
    {
        return $query->where('gender', $gender);
    }
}
