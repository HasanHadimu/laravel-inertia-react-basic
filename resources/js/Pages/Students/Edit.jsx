import Sidebar from "@/Components/Sidebar";
import { Link, useForm } from '@inertiajs/react';
import { useEffect } from 'react';

export default function Edit({ student }) {
    const { data, setData, put, processing, errors } = useForm({
        name: student.name || '',
        email: student.email || '',
        gender: student.gender || 'Male',
        score: student.score || '',
        photo: student.photo || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('students.update', student.id));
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
                        <h1 className="text-3xl font-bold text-gray-800">Edit Student</h1>
                        <p className="text-gray-600 mt-2">Update student information</p>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white rounded-xl shadow-md overflow-hidden max-w-2xl">
                    <form onSubmit={handleSubmit} className="p-8">
                        {/* Name */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Full Name *
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter student name"
                            />
                            {errors.name && (
                                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address *
                            </label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter email address"
                            />
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                            )}
                        </div>

                        {/* Gender */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Gender *
                            </label>
                            <div className="flex space-x-4">
                                <label className="flex items-center">
                                    <input
                                        type="radio"
                                        value="Male"
                                        checked={data.gender === 'Male'}
                                        onChange={e => setData('gender', e.target.value)}
                                        className="mr-2"
                                    />
                                    Male
                                </label>
                                <label className="flex items-center">
                                    <input
                                        type="radio"
                                        value="Female"
                                        checked={data.gender === 'Female'}
                                        onChange={e => setData('gender', e.target.value)}
                                        className="mr-2"
                                    />
                                    Female
                                </label>
                            </div>
                            {errors.gender && (
                                <p className="mt-1 text-sm text-red-600">{errors.gender}</p>
                            )}
                        </div>

                        {/* Score */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Score *
                            </label>
                            <input
                                type="number"
                                min="0"
                                max="100"
                                value={data.score}
                                onChange={e => setData('score', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter score (0-100)"
                            />
                            {errors.score && (
                                <p className="mt-1 text-sm text-red-600">{errors.score}</p>
                            )}
                        </div>

                        {/* Photo URL */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Photo URL (Optional)
                            </label>
                            <input
                                type="url"
                                value={data.photo}
                                onChange={e => setData('photo', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter photo URL"
                            />
                            {errors.photo && (
                                <p className="mt-1 text-sm text-red-600">{errors.photo}</p>
                            )}

                            {/* Preview Photo */}
                            {data.photo && (
                                <div className="mt-2">
                                    <img
                                        src={data.photo}
                                        alt="Preview"
                                        className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = `https://ui-avatars.com/api/?name=${data.name}&background=random`;
                                        }}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end space-x-3">
                            <Link
                                href={route('students.index')}
                                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition duration-200"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition duration-200 disabled:opacity-50"
                            >
                                {processing ? 'Updating...' : 'Update Student'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
