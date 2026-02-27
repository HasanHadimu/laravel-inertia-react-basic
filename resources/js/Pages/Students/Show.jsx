import Sidebar from "@/Components/Sidebar";
import { Link } from '@inertiajs/react';

export default function Show({ student }) {
    const getScoreColor = (score) => {
        if (score >= 90) return "bg-green-100 text-green-700";
        if (score >= 80) return "bg-blue-100 text-blue-700";
        if (score >= 70) return "bg-yellow-100 text-yellow-700";
        return "bg-red-100 text-red-700";
    };

    return (
        <div className="flex">
            <Sidebar />

            <div className="flex-1 p-8 bg-gray-50 min-h-screen" style={{ marginLeft: '16rem' }} id="main-content">
                {/* Header */}
                <div className="mb-8 flex items-center">
                    <Link
                        href={route('students.index')}
                        className="mr-4 text-gray-600 hover:text-gray-900"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Student Details</h1>
                        <p className="text-gray-600 mt-2">View complete information about the student</p>
                    </div>
                </div>

                {/* Student Details Card */}
                <div className="bg-white rounded-xl shadow-md overflow-hidden max-w-2xl">
                    {/* Profile Header */}
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-6">
                        <div className="flex items-center">
                            <img
                                src={student.photo || `https://ui-avatars.com/api/?name=${student.name}&background=random&size=128`}
                                alt={student.name}
                                className="w-24 h-24 rounded-full border-4 border-white object-cover"
                            />
                            <div className="ml-6">
                                <h2 className="text-2xl font-bold text-white">{student.name}</h2>
                                <p className="text-blue-100">{student.email}</p>
                            </div>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="p-8">
                        <div className="grid grid-cols-2 gap-6">
                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Full Name
                                </label>
                                <p className="text-lg font-semibold text-gray-900">{student.name}</p>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Email Address
                                </label>
                                <p className="text-lg font-semibold text-gray-900">{student.email}</p>
                            </div>

                            {/* Gender */}
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Gender
                                </label>
                                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                                    student.gender === 'Male'
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'bg-pink-100 text-pink-700'
                                }`}>
                                    {student.gender}
                                </span>
                            </div>

                            {/* Score */}
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Score
                                </label>
                                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getScoreColor(student.score)}`}>
                                    {student.score}
                                </span>
                            </div>

                            {/* Created At */}
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Created At
                                </label>
                                <p className="text-gray-900">
                                    {new Date(student.created_at).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </p>
                            </div>

                            {/* Last Updated */}
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Last Updated
                                </label>
                                <p className="text-gray-900">
                                    {new Date(student.updated_at).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-8 flex justify-end space-x-3 border-t pt-6">
                            <Link
                                href={route('students.edit', student.id)}
                                className="px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition duration-200 flex items-center"
                            >
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                Edit Student
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
