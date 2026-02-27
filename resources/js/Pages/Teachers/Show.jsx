import Sidebar from "@/Components/Sidebar";
import { Link } from '@inertiajs/react';

export default function Show({ teacher }) {
    const getExperienceColor = (years) => {
        if (years >= 10) return "bg-green-100 text-green-700";
        if (years >= 7) return "bg-blue-100 text-blue-700";
        if (years >= 4) return "bg-yellow-100 text-yellow-700";
        return "bg-gray-100 text-gray-700";
    };

    return (
        <div className="flex">
            <Sidebar />

            <div className="flex-1 p-8 bg-gray-50 min-h-screen" style={{ marginLeft: '16rem' }} id="main-content">
                {/* Header */}
                <div className="mb-8 flex items-center">
                    <Link
                        href={route('teachers.index')}
                        className="mr-4 text-gray-600 hover:text-gray-900"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Teacher Details</h1>
                        <p className="text-gray-600 mt-2">View complete information about the teacher</p>
                    </div>
                </div>

                {/* Teacher Details Card */}
                <div className="bg-white rounded-xl shadow-md overflow-hidden max-w-3xl">
                    {/* Profile Header */}
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 px-8 py-6">
                        <div className="flex items-center">
                            <img
                                src={teacher.photo || `https://ui-avatars.com/api/?name=${teacher.name}&background=random&size=128`}
                                alt={teacher.name}
                                className="w-24 h-24 rounded-full border-4 border-white object-cover"
                            />
                            <div className="ml-6">
                                <h2 className="text-2xl font-bold text-white">{teacher.name}</h2>
                                <p className="text-purple-100">{teacher.email}</p>
                                <span className="inline-block mt-2 px-3 py-1 bg-white text-purple-700 rounded-full text-sm font-medium">
                                    {teacher.subject} Teacher
                                </span>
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
                                <p className="text-lg font-semibold text-gray-900">{teacher.name}</p>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Email Address
                                </label>
                                <p className="text-lg font-semibold text-gray-900">{teacher.email}</p>
                            </div>

                            {/* Gender */}
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Gender
                                </label>
                                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                                    teacher.gender === 'Male'
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'bg-pink-100 text-pink-700'
                                }`}>
                                    {teacher.gender}
                                </span>
                            </div>

                            {/* Subject */}
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Subject
                                </label>
                                <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                                    {teacher.subject}
                                </span>
                            </div>

                            {/* Experience */}
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Experience
                                </label>
                                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getExperienceColor(teacher.experience_years)}`}>
                                    {teacher.experience_years} years
                                </span>
                            </div>

                            {/* Qualification */}
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Qualification
                                </label>
                                <p className="text-gray-900">{teacher.qualification || '-'}</p>
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Phone Number
                                </label>
                                <p className="text-gray-900">{teacher.phone || '-'}</p>
                            </div>

                            {/* Join Date */}
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Join Date
                                </label>
                                <p className="text-gray-900">
                                    {teacher.join_date
                                        ? new Date(teacher.join_date).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })
                                        : '-'
                                    }
                                </p>
                            </div>

                            {/* Address */}
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Address
                                </label>
                                <p className="text-gray-900">{teacher.address || '-'}</p>
                            </div>

                            {/* Created At */}
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">
                                    Created At
                                </label>
                                <p className="text-gray-900">
                                    {new Date(teacher.created_at).toLocaleDateString('en-US', {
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
                                    {new Date(teacher.updated_at).toLocaleDateString('en-US', {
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
                                href={route('teachers.edit', teacher.id)}
                                className="px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition duration-200 flex items-center"
                            >
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                Edit Teacher
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
