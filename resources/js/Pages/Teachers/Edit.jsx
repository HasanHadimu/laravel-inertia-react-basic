import Sidebar from "@/Components/Sidebar";
import { Link, useForm } from '@inertiajs/react';

export default function Edit({ teacher }) {
    const { data, setData, put, processing, errors } = useForm({
        name: teacher.name || '',
        email: teacher.email || '',
        gender: teacher.gender || 'Male',
        subject: teacher.subject || '',
        experience_years: teacher.experience_years || '',
        phone: teacher.phone || '',
        address: teacher.address || '',
        photo: teacher.photo || '',
        qualification: teacher.qualification || '',
        join_date: teacher.join_date || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('teachers.update', teacher.id));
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
                        <h1 className="text-3xl font-bold text-gray-800">Edit Teacher</h1>
                        <p className="text-gray-600 mt-2">Update teacher information</p>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white rounded-xl shadow-md overflow-hidden max-w-3xl">
                    <form onSubmit={handleSubmit} className="p-8">
                        <div className="grid grid-cols-2 gap-6">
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
                                    placeholder="Enter teacher name"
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

                            {/* Subject */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Subject *
                                </label>
                                <input
                                    type="text"
                                    value={data.subject}
                                    onChange={e => setData('subject', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter subject (e.g., Mathematics)"
                                />
                                {errors.subject && (
                                    <p className="mt-1 text-sm text-red-600">{errors.subject}</p>
                                )}
                            </div>

                            {/* Experience Years */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Experience (Years) *
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    max="50"
                                    value={data.experience_years}
                                    onChange={e => setData('experience_years', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter years of experience"
                                />
                                {errors.experience_years && (
                                    <p className="mt-1 text-sm text-red-600">{errors.experience_years}</p>
                                )}
                            </div>

                            {/* Qualification */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Qualification
                                </label>
                                <input
                                    type="text"
                                    value={data.qualification}
                                    onChange={e => setData('qualification', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="e.g., S.Pd, M.Pd"
                                />
                                {errors.qualification && (
                                    <p className="mt-1 text-sm text-red-600">{errors.qualification}</p>
                                )}
                            </div>

                            {/* Phone */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Phone Number
                                </label>
                                <input
                                    type="text"
                                    value={data.phone}
                                    onChange={e => setData('phone', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter phone number"
                                />
                                {errors.phone && (
                                    <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                                )}
                            </div>

                            {/* Join Date */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Join Date
                                </label>
                                <input
                                    type="date"
                                    value={data.join_date}
                                    onChange={e => setData('join_date', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                                {errors.join_date && (
                                    <p className="mt-1 text-sm text-red-600">{errors.join_date}</p>
                                )}
                            </div>

                            {/* Photo URL */}
                            <div className="mb-6 col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Photo URL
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

                            {/* Address */}
                            <div className="mb-6 col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Address
                                </label>
                                <textarea
                                    value={data.address}
                                    onChange={e => setData('address', e.target.value)}
                                    rows="3"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter address"
                                />
                                {errors.address && (
                                    <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                                )}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end space-x-3 mt-6">
                            <Link
                                href={route('teachers.index')}
                                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition duration-200"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition duration-200 disabled:opacity-50"
                            >
                                {processing ? 'Updating...' : 'Update Teacher'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
