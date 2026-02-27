<?php

namespace App\Http\Controllers;

use App\Models\Student;
use App\Models\Teacher;
use App\Models\Classes;
use App\Models\User;
use App\Models\Schedule;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * Display the dashboard with dynamic data.
     */
    public function index()
    {
        // Statistik Utama
        $totalStudents = Student::count();
        $totalTeachers = Teacher::count();
        $totalClasses = Classes::count();
        $totalUsers = User::count();

        // Hitung siswa aktif
        $activeStudents = Student::where('status', 'Active')->count();
        $activeTeachers = Teacher::where('status', 'Active')->count();

        // Distribusi siswa per kelas (berdasarkan field 'class' di tabel students)
        $studentsPerClass = Student::select('class', DB::raw('count(*) as total'))
            ->whereNotNull('class')
            ->groupBy('class')
            ->orderBy('total', 'desc')
            ->get()
            ->map(function($item) {
                return [
                    'name' => $item->class ?: 'Unassigned',
                    'total' => $item->total
                ];
            });

        // Statistik berdasarkan gender
        $studentGenderStats = Student::select('gender', DB::raw('count(*) as total'))
            ->groupBy('gender')
            ->get();

        $teacherGenderStats = Teacher::select('gender', DB::raw('count(*) as total'))
            ->groupBy('gender')
            ->get();

        // Statistik status
        $studentStatusStats = Student::select('status', DB::raw('count(*) as total'))
            ->groupBy('status')
            ->get();

        $teacherStatusStats = Teacher::select('status', DB::raw('count(*) as total'))
            ->groupBy('status')
            ->get();

        // Rata-rata skor siswa
        $averageScore = Student::avg('score');

        // Distribusi skor siswa
        $scoreDistribution = [
            'excellent' => Student::where('score', '>=', 90)->count(),
            'good' => Student::whereBetween('score', [80, 89])->count(),
            'average' => Student::whereBetween('score', [70, 79])->count(),
            'below' => Student::where('score', '<', 70)->count(),
            'no_score' => Student::whereNull('score')->count(),
        ];

        // Guru berdasarkan subjek
        $teachersBySubject = Teacher::select('subject', DB::raw('count(*) as total'))
            ->whereNotNull('subject')
            ->groupBy('subject')
            ->orderBy('total', 'desc')
            ->limit(5)
            ->get();

        // Recent Activities
        $recentActivities = $this->getRecentActivities();

        // Jadwal hari ini (jika tabel schedule ada)
        $todaySchedule = [];
        if (class_exists(Schedule::class)) {
            try {
                $today = now()->format('l');
                $todaySchedule = Schedule::with(['class', 'teacher'])
                    ->where('day', $today)
                    ->orderBy('time_start')
                    ->limit(5)
                    ->get();
            } catch (\Exception $e) {
                $todaySchedule = [];
            }
        }

        return Inertia::render('Dashboard/index', [
            'stats' => [
                'totalStudents' => $totalStudents,
                'totalTeachers' => $totalTeachers,
                'totalClasses' => $totalClasses,
                'totalUsers' => $totalUsers,
                'activeStudents' => $activeStudents,
                'activeTeachers' => $activeTeachers,
                'averageScore' => round($averageScore, 2) ?: 0,
            ],
            'charts' => [
                'studentsPerClass' => $studentsPerClass,
                'studentGender' => $studentGenderStats,
                'teacherGender' => $teacherGenderStats,
                'studentStatus' => $studentStatusStats,
                'teacherStatus' => $teacherStatusStats,
                'scoreDistribution' => $scoreDistribution,
                'teachersBySubject' => $teachersBySubject,
            ],
            'recentActivities' => $recentActivities,
            'todaySchedule' => $todaySchedule,
            'lastUpdate' => now()->format('Y-m-d H:i:s'),
        ]);
    }

    /**
     * Get recent activities from all models.
     */
    private function getRecentActivities()
    {
        $activities = [];

        // Recent students
        $recentStudents = Student::latest()->take(5)->get();
        foreach ($recentStudents as $student) {
            $activities[] = [
                'id' => 'student-' . $student->id,
                'type' => 'student',
                'title' => 'New student registered',
                'description' => $student->name . ' (NIS: ' . ($student->nis ?: '-') . ')',
                'user' => $student->name,
                'time' => $student->created_at->diffForHumans(),
                'created_at' => $student->created_at,
                'icon' => 'user',
                'color' => 'blue',
                'status' => $student->status,
            ];
        }

        // Recent teachers
        $recentTeachers = Teacher::latest()->take(5)->get();
        foreach ($recentTeachers as $teacher) {
            $activities[] = [
                'id' => 'teacher-' . $teacher->id,
                'type' => 'teacher',
                'title' => 'New teacher joined',
                'description' => $teacher->name . ' - ' . ($teacher->subject ?: 'No subject'),
                'user' => $teacher->name,
                'time' => $teacher->created_at->diffForHumans(),
                'created_at' => $teacher->created_at,
                'icon' => 'academic',
                'color' => 'green',
                'status' => $teacher->status,
            ];
        }

        // Recent classes (jika ada)
        if (class_exists(Classes::class)) {
            try {
                $recentClasses = Classes::latest()->take(5)->get();
                foreach ($recentClasses as $class) {
                    $activities[] = [
                        'id' => 'class-' . $class->id,
                        'type' => 'class',
                        'title' => 'New class created',
                        'description' => 'Class ' . $class->name . ' - ' . ($class->academic_year ?: 'Current'),
                        'user' => $class->name,
                        'time' => $class->created_at->diffForHumans(),
                        'created_at' => $class->created_at,
                        'icon' => 'class',
                        'color' => 'yellow',
                    ];
                }
            } catch (\Exception $e) {
                // Skip if error
            }
        }

        // Sort by created_at descending
        usort($activities, function($a, $b) {
            return $b['created_at'] <=> $a['created_at'];
        });

        return array_slice($activities, 0, 10);
    }
}
