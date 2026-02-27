<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class ClassesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Data kelas (bisa diganti dengan data dari database nantinya)
        $classes = [
            ['id' => 1, 'name' => 'X RPL 1', 'level' => 'X', 'major' => 'RPL', 'students' => 32, 'homeroom' => 'Dr. Ahmad Rizal', 'room' => 'Lab Komputer 1'],
            ['id' => 2, 'name' => 'X RPL 2', 'level' => 'X', 'major' => 'RPL', 'students' => 30, 'homeroom' => 'Prof. Siti Nurhaliza', 'room' => 'Lab Komputer 2'],
            ['id' => 3, 'name' => 'XI RPL 1', 'level' => 'XI', 'major' => 'RPL', 'students' => 28, 'homeroom' => 'Dr. Bambang Supriyadi', 'room' => 'Lab Komputer 1'],
            ['id' => 4, 'name' => 'XI RPL 2', 'level' => 'XI', 'major' => 'RPL', 'students' => 29, 'homeroom' => 'Dra. Ratna Dewi', 'room' => 'Lab Komputer 2'],
            ['id' => 5, 'name' => 'XII RPL 1', 'level' => 'XII', 'major' => 'RPL', 'students' => 27, 'homeroom' => 'Drs. Hidayatullah', 'room' => 'Lab Komputer 1'],
            ['id' => 6, 'name' => 'XII RPL 2', 'level' => 'XII', 'major' => 'RPL', 'students' => 26, 'homeroom' => 'Dr. Linda Wijaya', 'room' => 'Lab Komputer 2'],
            ['id' => 7, 'name' => 'X TKJ 1', 'level' => 'X', 'major' => 'TKJ', 'students' => 31, 'homeroom' => 'Prof. Agus Salim', 'room' => 'Lab Jaringan 1'],
            ['id' => 8, 'name' => 'X TKJ 2', 'level' => 'X', 'major' => 'TKJ', 'students' => 30, 'homeroom' => 'Dra. Maya Anggraini', 'room' => 'Lab Jaringan 2'],
            ['id' => 9, 'name' => 'XI TKJ 1', 'level' => 'XI', 'major' => 'TKJ', 'students' => 28, 'homeroom' => 'Dr. Muhammad Iqbal', 'room' => 'Lab Jaringan 1'],
            ['id' => 10, 'name' => 'XI TKJ 2', 'level' => 'XI', 'major' => 'TKJ', 'students' => 27, 'homeroom' => 'Dra. Sarah Wijayanti', 'room' => 'Lab Jaringan 2'],
            ['id' => 11, 'name' => 'XII TKJ 1', 'level' => 'XII', 'major' => 'TKJ', 'students' => 25, 'homeroom' => 'Dr. Ahmad Rizal', 'room' => 'Lab Jaringan 1'],
            ['id' => 12, 'name' => 'XII TKJ 2', 'level' => 'XII', 'major' => 'TKJ', 'students' => 24, 'homeroom' => 'Prof. Siti Nurhaliza', 'room' => 'Lab Jaringan 2'],
        ];

        // Hitung statistik
        $totalClasses = count($classes);
        $totalStudents = array_sum(array_column($classes, 'students'));
        $averageStudents = $totalClasses > 0 ? round($totalStudents / $totalClasses) : 0;

        return Inertia::render('Classes', [
            'classes' => $classes,
            'statistics' => [
                'total_classes' => $totalClasses,
                'total_students' => $totalStudents,
                'average_students' => $averageStudents,
            ],
            'filters' => [
                'levels' => ['X', 'XI', 'XII'],
                'majors' => ['RPL', 'TKJ'],
            ],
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
