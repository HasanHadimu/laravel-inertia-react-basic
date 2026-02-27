<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class ScheduleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Data jadwal per hari
        $scheduleData = [
            'Monday' => [
                ['id' => 1, 'time' => '07:00 - 08:30', 'subject' => 'Mathematics', 'class' => 'XII RPL 1', 'teacher' => 'Dr. Ahmad Rizal', 'room' => 'Lab Komputer 1'],
                ['id' => 2, 'time' => '08:30 - 10:00', 'subject' => 'Physics', 'class' => 'XII RPL 2', 'teacher' => 'Prof. Siti Nurhaliza', 'room' => 'Lab Fisika'],
                ['id' => 3, 'time' => '10:15 - 11:45', 'subject' => 'Chemistry', 'class' => 'XI RPL 1', 'teacher' => 'Dr. Bambang Supriyadi', 'room' => 'Lab Kimia'],
                ['id' => 4, 'time' => '12:30 - 14:00', 'subject' => 'Biology', 'class' => 'XI RPL 2', 'teacher' => 'Dra. Ratna Dewi', 'room' => 'Lab Biologi'],
                ['id' => 5, 'time' => '14:00 - 15:30', 'subject' => 'English', 'class' => 'X RPL 1', 'teacher' => 'Dr. Linda Wijaya', 'room' => 'Ruang 101'],
            ],
            'Tuesday' => [
                ['id' => 6, 'time' => '07:00 - 08:30', 'subject' => 'History', 'class' => 'XII RPL 1', 'teacher' => 'Drs. Hidayatullah', 'room' => 'Ruang 102'],
                ['id' => 7, 'time' => '08:30 - 10:00', 'subject' => 'Economics', 'class' => 'XII RPL 2', 'teacher' => 'Prof. Agus Salim', 'room' => 'Ruang 103'],
                ['id' => 8, 'time' => '10:15 - 11:45', 'subject' => 'Art & Culture', 'class' => 'XI RPL 1', 'teacher' => 'Dra. Maya Anggraini', 'room' => 'Ruang Seni'],
                ['id' => 9, 'time' => '12:30 - 14:00', 'subject' => 'Computer Science', 'class' => 'XI RPL 2', 'teacher' => 'Dr. Muhammad Iqbal', 'room' => 'Lab Komputer 2'],
                ['id' => 10, 'time' => '14:00 - 15:30', 'subject' => 'Indonesian Literature', 'class' => 'X RPL 2', 'teacher' => 'Dra. Sarah Wijayanti', 'room' => 'Ruang 104'],
            ],
            'Wednesday' => [
                ['id' => 11, 'time' => '07:00 - 08:30', 'subject' => 'Mathematics', 'class' => 'XI RPL 1', 'teacher' => 'Dr. Ahmad Rizal', 'room' => 'Lab Komputer 1'],
                ['id' => 12, 'time' => '08:30 - 10:00', 'subject' => 'Physics', 'class' => 'XI RPL 2', 'teacher' => 'Prof. Siti Nurhaliza', 'room' => 'Lab Fisika'],
                ['id' => 13, 'time' => '10:15 - 11:45', 'subject' => 'Chemistry', 'class' => 'X RPL 1', 'teacher' => 'Dr. Bambang Supriyadi', 'room' => 'Lab Kimia'],
                ['id' => 14, 'time' => '12:30 - 14:00', 'subject' => 'Biology', 'class' => 'X RPL 2', 'teacher' => 'Dra. Ratna Dewi', 'room' => 'Lab Biologi'],
                ['id' => 15, 'time' => '14:00 - 15:30', 'subject' => 'History', 'class' => 'XII RPL 1', 'teacher' => 'Drs. Hidayatullah', 'room' => 'Ruang 102'],
            ],
            'Thursday' => [
                ['id' => 16, 'time' => '07:00 - 08:30', 'subject' => 'English', 'class' => 'XII RPL 2', 'teacher' => 'Dr. Linda Wijaya', 'room' => 'Ruang 101'],
                ['id' => 17, 'time' => '08:30 - 10:00', 'subject' => 'Economics', 'class' => 'XI RPL 1', 'teacher' => 'Prof. Agus Salim', 'room' => 'Ruang 103'],
                ['id' => 18, 'time' => '10:15 - 11:45', 'subject' => 'Art & Culture', 'class' => 'XI RPL 2', 'teacher' => 'Dra. Maya Anggraini', 'room' => 'Ruang Seni'],
                ['id' => 19, 'time' => '12:30 - 14:00', 'subject' => 'Computer Science', 'class' => 'X RPL 1', 'teacher' => 'Dr. Muhammad Iqbal', 'room' => 'Lab Komputer 2'],
                ['id' => 20, 'time' => '14:00 - 15:30', 'subject' => 'Indonesian Literature', 'class' => 'X RPL 2', 'teacher' => 'Dra. Sarah Wijayanti', 'room' => 'Ruang 104'],
            ],
            'Friday' => [
                ['id' => 21, 'time' => '07:00 - 08:30', 'subject' => 'Mathematics', 'class' => 'XII RPL 2', 'teacher' => 'Dr. Ahmad Rizal', 'room' => 'Lab Komputer 1'],
                ['id' => 22, 'time' => '08:30 - 10:00', 'subject' => 'Physics', 'class' => 'XI RPL 1', 'teacher' => 'Prof. Siti Nurhaliza', 'room' => 'Lab Fisika'],
                ['id' => 23, 'time' => '10:15 - 11:45', 'subject' => 'Chemistry', 'class' => 'XI RPL 2', 'teacher' => 'Dr. Bambang Supriyadi', 'room' => 'Lab Kimia'],
                ['id' => 24, 'time' => '12:30 - 14:00', 'subject' => 'Biology', 'class' => 'X RPL 1', 'teacher' => 'Dra. Ratna Dewi', 'room' => 'Lab Biologi'],
                ['id' => 25, 'time' => '14:00 - 15:30', 'subject' => 'English', 'class' => 'X RPL 2', 'teacher' => 'Dr. Linda Wijaya', 'room' => 'Ruang 101'],
            ],
            'Saturday' => [
                ['id' => 26, 'time' => '08:00 - 09:30', 'subject' => 'Extracurricular', 'class' => 'All Classes', 'teacher' => 'Various', 'room' => 'Various'],
                ['id' => 27, 'time' => '09:30 - 11:00', 'subject' => 'Extracurricular', 'class' => 'All Classes', 'teacher' => 'Various', 'room' => 'Various'],
            ],
        ];

        // Daftar hari
        $days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

        // Warna untuk setiap mata pelajaran (untuk frontend)
        $subjectColors = [
            'Mathematics' => 'bg-blue-100 text-blue-700',
            'Physics' => 'bg-green-100 text-green-700',
            'Chemistry' => 'bg-yellow-100 text-yellow-700',
            'Biology' => 'bg-emerald-100 text-emerald-700',
            'History' => 'bg-orange-100 text-orange-700',
            'Economics' => 'bg-indigo-100 text-indigo-700',
            'English' => 'bg-pink-100 text-pink-700',
            'Art & Culture' => 'bg-purple-100 text-purple-700',
            'Computer Science' => 'bg-cyan-100 text-cyan-700',
            'Indonesian Literature' => 'bg-rose-100 text-rose-700',
            'Extracurricular' => 'bg-gray-100 text-gray-700',
        ];

        return Inertia::render('Schedule', [
            'scheduleData' => $scheduleData,
            'days' => $days,
            'subjectColors' => $subjectColors,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
