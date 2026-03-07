import Sidebar from "@/Components/Sidebar";
import { Link, useForm } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        role: 'Student', // Default role
        description: '',
        permissions: [],
        status: 'Active',
        color: '#3B82F6', // Default blue color
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('roles.store'));
    };

    // Daftar permissions yang tersedia
    const availablePermissions = [
        { id: 'view_students', label: 'View Students' },
        { id: 'create_students', label: 'Create Students' },
        { id: 'edit_students', label: 'Edit Students' },
        { id: 'delete_students', label: 'Delete Students' },
        { id: 'view_teachers', label: 'View Teachers' },
        { id: 'create_teachers', label: 'Create Teachers' },
        { id: 'edit_teachers', label: 'Edit Teachers' },
        { id: 'delete_teachers', label: 'Delete Teachers' },
        { id: 'manage_users', label: 'Manage Users' },
        { id: 'manage_roles', label: 'Manage Roles' },
        { id: 'view_reports', label: 'View Reports' },
        { id: 'manage_settings', label: 'Manage Settings' },
    ];

    const handlePermissionChange = (permissionId) => {
        const updatedPermissions = data.permissions.includes(permissionId)
            ? data.permissions.filter(id => id !== permissionId)
            : [...data.permissions, permissionId];

        setData('permissions', updatedPermissions);
    };

    const selectAllPermissions = () => {
        if (data.permissions.length === availablePermissions.length) {
            setData('permissions', []);
        } else {
            setData('permissions', availablePermissions.map(p => p.id));
        }
    };

    return (
        <div className="flex">
            <Sidebar />

            <div className="flex-1 p-8 bg-gray-50 min-h-screen" style={{ marginLeft: '16rem' }} id="main-content">
                {/* Header */}
                <div className="mb-8 flex items-center">
                    <Link
                        href={route('roles.index')}
                        className="mr-4 text-gray-600 hover:text-gray-900"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Create New Role</h1>
                        <p className="text-gray-600 mt-2">Define a new role and set its permissions</p>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white rounded-xl shadow-md overflow-hidden max-w-3xl">
                    <form onSubmit={handleSubmit} className="p-8">
                        {/* Role Name */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Role Name *
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter role name (e.g., Admin, Teacher, Student)"
                            />
                            {errors.name && (
                                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                            )}
                        </div>

                        {/* Role Color */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Role Color
                            </label>
                            <div className="flex items-center space-x-3">
                                <input
                                    type="color"
                                    value={data.color}
                                    onChange={e => setData('color', e.target.value)}
                                    className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
                                />
                                <input
                                    type="text"
                                    value={data.color}
                                    onChange={e => setData('color', e.target.value)}
                                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="#RRGGBB"
                                />
                            </div>
                            {errors.color && (
                                <p className="mt-1 text-sm text-red-600">{errors.color}</p>
                            )}
                        </div>

                        {/* Description */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Description
                            </label>
                            <textarea
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                                rows="3"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter role description"
                            />
                            {errors.description && (
                                <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                            )}
                        </div>

                        {/* Status */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Status *
                            </label>
                            <select
                                value={data.status}
                                onChange={e => setData('status', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                            {errors.status && (
                                <p className="mt-1 text-sm text-red-600">{errors.status}</p>
                            )}
                        </div>

                        {/* Permissions */}
                        <div className="mb-6">
                            <div className="flex justify-between items-center mb-3">
                                <label className="block text-sm font-medium text-gray-700">
                                    Permissions *
                                </label>
                                <button
                                    type="button"
                                    onClick={selectAllPermissions}
                                    className="text-sm text-blue-600 hover:text-blue-800"
                                >
                                    {data.permissions.length === availablePermissions.length
                                        ? 'Deselect All'
                                        : 'Select All'}
                                </button>
                            </div>

                            <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                                <div className="grid grid-cols-2 gap-3">
                                    {availablePermissions.map((permission) => (
                                        <label key={permission.id} className="flex items-center space-x-2 p-2 hover:bg-white rounded-lg transition">
                                            <input
                                                type="checkbox"
                                                checked={data.permissions.includes(permission.id)}
                                                onChange={() => handlePermissionChange(permission.id)}
                                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                            />
                                            <span className="text-sm text-gray-700">{permission.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {errors.permissions && (
                                <p className="mt-1 text-sm text-red-600">{errors.permissions}</p>
                            )}

                            {/* Selected count */}
                            <p className="mt-2 text-sm text-gray-600">
                                {data.permissions.length} of {availablePermissions.length} permissions selected
                            </p>
                        </div>

                        {/* Preview Section */}
                        <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <h3 className="text-sm font-medium text-gray-700 mb-3">Role Preview</h3>
                            <div className="flex items-center space-x-2">
                                <span
                                    className="px-3 py-1 rounded-full text-sm font-medium"
                                    style={{
                                        backgroundColor: data.color + '20',
                                        color: data.color,
                                        border: `1px solid ${data.color}40`
                                    }}
                                >
                                    {data.name || 'Role Name'}
                                </span>
                                <span className={`text-sm ${
                                    data.status === 'Active' ? 'text-green-600' : 'text-gray-500'
                                }`}>
                                    • {data.status}
                                </span>
                            </div>
                            {data.description && (
                                <p className="mt-2 text-sm text-gray-600">{data.description}</p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end space-x-3">
                            <Link
                                href={route('roles.index')}
                                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition duration-200"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 disabled:opacity-50"
                            >
                                {processing ? 'Creating...' : 'Create Role'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
