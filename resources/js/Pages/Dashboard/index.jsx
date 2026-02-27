import Sidebar from "@/Components/Sidebar";
import { Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Dashboard({ stats, charts, recentActivities, todaySchedule, lastUpdate }) {
    const [isMobile, setIsMobile] = useState(false);

    // Check if mobile
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Function to get icon color based on activity type
    const getActivityIcon = (color, icon) => {
        const colors = {
            blue: 'bg-blue-100 text-blue-600',
            green: 'bg-green-100 text-green-600',
            yellow: 'bg-yellow-100 text-yellow-600',
            purple: 'bg-purple-100 text-purple-600',
            red: 'bg-red-100 text-red-600',
        };

        const icons = {
            user: (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
            ),
            academic: (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
            ),
            class: (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
                </svg>
            ),
            schedule: (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            ),
        };

        return (
            <div className={`${colors[color] || colors.blue} p-2 rounded-full mr-3 flex-shrink-0`}>
                {icons[icon] || icons.user}
            </div>
        );
    };

    // Format number with commas
    const formatNumber = (num) => {
        return num?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") || 0;
    };

    return (
        <div className="flex">
            <Sidebar />

            {/* Main Content - Responsive padding and margin */}
            <div
                className={`
                    flex-1 bg-gray-50 min-h-screen transition-all duration-300
                    ${isMobile ? 'p-4' : 'p-8'}
                `}
                style={{
                    marginLeft: isMobile ? '0' : '16rem',
                    width: isMobile ? '100%' : 'calc(100% - 16rem)'
                }}
                id="main-content"
            >
                {/* Header with Last Update - Stack on mobile */}
                <div className={`
                    flex flex-col gap-4 mb-8
                    ${isMobile ? 'mt-12' : 'flex-row justify-between items-center'}
                `}>
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Dashboard</h1>
                        <p className="text-sm md:text-base text-gray-600 mt-2">Welcome back! Here's what's happening today.</p>
                    </div>
                    <div className="text-xs md:text-sm text-gray-500 bg-white p-2 rounded-lg shadow-sm self-start md:self-auto">
                        Last updated: {lastUpdate}
                    </div>
                </div>

                {/* Stats Cards - Responsive grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {/* Total Students Card */}
                    <div className="bg-white rounded-xl shadow-md p-4 md:p-6 hover:shadow-lg transition duration-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs md:text-sm text-gray-500">Total Students</p>
                                <p className="text-xl md:text-3xl font-bold text-gray-800">{formatNumber(stats.totalStudents)}</p>
                                <p className="text-xs text-gray-400 mt-1">Avg. Score: {stats.averageScore}</p>
                            </div>
                            <div className="bg-blue-100 p-2 md:p-3 rounded-full">
                                <svg className="w-5 h-5 md:w-6 md:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                        </div>
                        <div className="mt-4 flex justify-between text-xs">
                            <span className="text-green-600">↑ {charts.studentGender?.find(g => g.gender === 'Male')?.total || 0} Male</span>
                            <span className="text-pink-600">↓ {charts.studentGender?.find(g => g.gender === 'Female')?.total || 0} Female</span>
                        </div>
                    </div>

                    {/* Total Teachers Card */}
                    <div className="bg-white rounded-xl shadow-md p-4 md:p-6 hover:shadow-lg transition duration-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs md:text-sm text-gray-500">Total Teachers</p>
                                <p className="text-xl md:text-3xl font-bold text-gray-800">{formatNumber(stats.totalTeachers)}</p>
                                <p className="text-xs text-gray-400 mt-1">{charts.teachersBySubject?.length || 0} Subjects</p>
                            </div>
                            <div className="bg-green-100 p-2 md:p-3 rounded-full">
                                <svg className="w-5 h-5 md:w-6 md:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                        </div>
                        <div className="mt-4 flex justify-between text-xs">
                            <span className="text-blue-600">{charts.teacherGender?.find(g => g.gender === 'Male')?.total || 0} Male</span>
                            <span className="text-pink-600">{charts.teacherGender?.find(g => g.gender === 'Female')?.total || 0} Female</span>
                        </div>
                    </div>

                    {/* Total Classes Card */}
                    <div className="bg-white rounded-xl shadow-md p-4 md:p-6 hover:shadow-lg transition duration-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs md:text-sm text-gray-500">Total Classes</p>
                                <p className="text-xl md:text-3xl font-bold text-gray-800">{formatNumber(stats.totalClasses)}</p>
                                <p className="text-xs text-gray-400 mt-1">Active this semester</p>
                            </div>
                            <div className="bg-yellow-100 p-2 md:p-3 rounded-full">
                                <svg className="w-5 h-5 md:w-6 md:h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                        </div>
                        <div className="mt-4">
                            <div className="flex justify-between text-xs">
                                <span className="text-gray-600">Most students:</span>
                                <span className="font-medium truncate ml-2">
                                    {charts.studentsPerClass?.length > 0
                                        ? `${charts.studentsPerClass[0].name} (${charts.studentsPerClass[0].total})`
                                        : 'N/A'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Total Users Card */}
                    <div className="bg-white rounded-xl shadow-md p-4 md:p-6 hover:shadow-lg transition duration-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs md:text-sm text-gray-500">Total Users</p>
                                <p className="text-xl md:text-3xl font-bold text-gray-800">{formatNumber(stats.totalUsers)}</p>
                                <p className="text-xs text-gray-400 mt-1">System users</p>
                            </div>
                            <div className="bg-purple-100 p-2 md:p-3 rounded-full">
                                <svg className="w-5 h-5 md:w-6 md:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                        </div>
                        <div className="mt-4 text-xs text-gray-500">
                            Active today: {recentActivities?.filter(a =>
                                new Date(a.created_at).toDateString() === new Date().toDateString()
                            ).length || 0}
                        </div>
                    </div>
                </div>

                {/* Score Distribution and Top Subjects - Stack on mobile */}
                <div className="mt-6 md:mt-8 grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
                    {/* Score Distribution - Full width on mobile */}
                    <div className="bg-white rounded-xl shadow-md p-4 md:p-6 lg:col-span-2">
                        <h2 className="text-base md:text-lg font-semibold text-gray-800 mb-4">Score Distribution</h2>
                        <div className="space-y-3 md:space-y-4">
                            {/* Excellent */}
                            <div>
                                <div className="flex justify-between text-xs md:text-sm mb-1">
                                    <span>Excellent (90-100)</span>
                                    <span className="font-medium">{charts.scoreDistribution?.excellent || 0} students</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-1.5 md:h-2">
                                    <div
                                        className="bg-green-600 h-1.5 md:h-2 rounded-full"
                                        style={{ width: `${stats.totalStudents > 0 ? (charts.scoreDistribution?.excellent / stats.totalStudents) * 100 : 0}%` }}
                                    ></div>
                                </div>
                            </div>

                            {/* Good */}
                            <div>
                                <div className="flex justify-between text-xs md:text-sm mb-1">
                                    <span>Good (80-89)</span>
                                    <span className="font-medium">{charts.scoreDistribution?.good || 0} students</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-1.5 md:h-2">
                                    <div
                                        className="bg-blue-600 h-1.5 md:h-2 rounded-full"
                                        style={{ width: `${stats.totalStudents > 0 ? (charts.scoreDistribution?.good / stats.totalStudents) * 100 : 0}%` }}
                                    ></div>
                                </div>
                            </div>

                            {/* Average */}
                            <div>
                                <div className="flex justify-between text-xs md:text-sm mb-1">
                                    <span>Average (70-79)</span>
                                    <span className="font-medium">{charts.scoreDistribution?.average || 0} students</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-1.5 md:h-2">
                                    <div
                                        className="bg-yellow-600 h-1.5 md:h-2 rounded-full"
                                        style={{ width: `${stats.totalStudents > 0 ? (charts.scoreDistribution?.average / stats.totalStudents) * 100 : 0}%` }}
                                    ></div>
                                </div>
                            </div>

                            {/* Below Average */}
                            <div>
                                <div className="flex justify-between text-xs md:text-sm mb-1">
                                    <span>Below Average (&lt;70)</span>
                                    <span className="font-medium">{charts.scoreDistribution?.below || 0} students</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-1.5 md:h-2">
                                    <div
                                        className="bg-red-600 h-1.5 md:h-2 rounded-full"
                                        style={{ width: `${stats.totalStudents > 0 ? (charts.scoreDistribution?.below / stats.totalStudents) * 100 : 0}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Top Subjects */}
                    <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
                        <h2 className="text-base md:text-lg font-semibold text-gray-800 mb-4">Top Subjects</h2>
                        <div className="space-y-3">
                            {charts.teachersBySubject?.map((subject, index) => (
                                <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                    <span className="text-xs md:text-sm text-gray-600">{subject.subject}</span>
                                    <div className="flex items-center">
                                        <span className="text-xs md:text-sm font-medium text-gray-800 mr-2">{subject.total} teachers</span>
                                        <div className="w-16 md:w-20 bg-gray-200 rounded-full h-1.5 md:h-2">
                                            <div
                                                className="bg-purple-600 h-1.5 md:h-2 rounded-full"
                                                style={{ width: `${(subject.total / stats.totalTeachers) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {(!charts.teachersBySubject || charts.teachersBySubject.length === 0) && (
                                <p className="text-xs md:text-sm text-gray-500 text-center py-4">No data available</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Two Column Layout for Activities and Schedule */}
                <div className="mt-6 md:mt-8 grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                    {/* Recent Activities */}
                    <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
                        <h2 className="text-base md:text-lg font-semibold text-gray-800 mb-4">Recent Activities</h2>
                        <div className="space-y-3 md:space-y-4 max-h-80 md:max-h-96 overflow-y-auto">
                            {recentActivities?.map((activity) => (
                                <div key={activity.id} className="flex items-start justify-between py-2 border-b last:border-0">
                                    <div className="flex items-start">
                                        {getActivityIcon(activity.color, activity.icon)}
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs md:text-sm font-medium text-gray-800 truncate">{activity.title}</p>
                                            <p className="text-xs text-gray-500 truncate">{activity.description}</p>
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-400 ml-2 flex-shrink-0">{activity.time}</span>
                                </div>
                            ))}
                            {(!recentActivities || recentActivities.length === 0) && (
                                <p className="text-xs md:text-sm text-gray-500 text-center py-4">No recent activities</p>
                            )}
                        </div>
                    </div>

                    {/* Today's Schedule */}
                    <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
                        <h2 className="text-base md:text-lg font-semibold text-gray-800 mb-4">Today's Schedule</h2>
                        <div className="space-y-3 md:space-y-4">
                            {todaySchedule?.map((schedule) => (
                                <div key={schedule.id} className="flex flex-col sm:flex-row sm:items-center p-3 bg-gray-50 rounded-lg gap-2">
                                    <div className="flex items-center">
                                        <div className="bg-blue-100 p-2 rounded-full mr-3 flex-shrink-0">
                                            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs md:text-sm font-medium text-gray-800 truncate">{schedule.subject}</p>
                                            <p className="text-xs text-gray-500">
                                                {schedule.class?.name} • {schedule.time_start} - {schedule.time_end}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-400 sm:ml-auto pl-9 sm:pl-0">{schedule.teacher?.name}</span>
                                </div>
                            ))}
                            {(!todaySchedule || todaySchedule.length === 0) && (
                                <div className="text-center py-6 md:py-8">
                                    <svg className="w-10 h-10 md:w-12 md:h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <p className="text-xs md:text-sm text-gray-500">No schedule for today</p>
                                </div>
                            )}
                        </div>

                        {/* Quick Links - Stack on mobile */}
                        <div className="mt-4 md:mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                            <Link
                                href={route('students.create')}
                                className="text-center px-3 py-2 bg-blue-50 text-blue-600 rounded-lg text-xs md:text-sm hover:bg-blue-100 transition duration-200"
                            >
                                + Add Student
                            </Link>
                            <Link
                                href={route('teachers.create')}
                                className="text-center px-3 py-2 bg-green-50 text-green-600 rounded-lg text-xs md:text-sm hover:bg-green-100 transition duration-200"
                            >
                                + Add Teacher
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
