<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Teacher extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'email',
        'gender',
        'subject',
        'experience_years',
        'photo',
        'nip',
        'qualification',
        'phone',
        'address',
        'status',
        'join_date',
    ];

    protected $casts = [
        'join_date' => 'date',
        'experience_years' => 'integer',
    ];

    /**
     * Scope untuk filter guru aktif
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'Active');
    }

    /**
     * Scope untuk filter berdasarkan subject
     */
    public function scopeSubject($query, $subject)
    {
        return $query->where('subject', $subject);
    }
}
