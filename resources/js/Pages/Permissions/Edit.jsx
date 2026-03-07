import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { ArrowLeft, Save, Shield } from 'lucide-react';
import Sidebar from "@/Components/Sidebar";
import { Button } from "@/Components/ui/button";

export default function Edit({ permission, flash }) {
    const [formData, setFormData] = useState({
        name: permission.name,
        guard_name: permission.guard_name
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: null
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        router.put(route('permissions.update', permission.id), formData, {
            onSuccess: () => {
                setIsSubmitting(false);
            },
            onError: (errors) => {
                setErrors(errors);
                setIsSubmitting(false);
            }
        });
    };

    const getModuleName = (permissionName) => {
        const parts = permissionName.split(' ');
        return parts.length > 1 ? parts[0] : 'general';
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />

            <div className="flex-1 p-4 md:p-8" style={{ marginLeft: '16rem', width: 'calc(100% - 16rem)' }}>
                {/* Header */}
                <div className="mb-6 flex items-center space-x-4">
                    <Link
                        href={route('permissions.index')}
                        className="p-2 hover:bg-gray-100 rounded-lg transition"
                    >
                        <ArrowLeft className="w-5 h-5 text-gray-600" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Edit Permission</h1>
                        <p className="text-sm text-gray-600 mt-1">
                            Update permission information
                        </p>
                    </div>
                </div>

                {/* Flash Message */}
                {flash?.error && (
                    <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                        {flash.error}
                    </div>
                )}

                {/* Form */}
                <div className="bg-white rounded-xl shadow-md p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Permission Name */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                Permission Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                    errors.name ? 'border-red-500' : 'border-gray-300'
                                }`}
                            />
                            {errors.name && (
                                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                            )}
                        </div>

                        {/* Guard Name */}
                        <div>
                            <label htmlFor="guard_name" className="block text-sm font-medium text-gray-700 mb-2">
                                Guard Name <span className="text-red-500">*</span>
                            </label>
                            <select
                                id="guard_name"
                                name="guard_name"
                                value={formData.guard_name}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                    errors.guard_name ? 'border-red-500' : 'border-gray-300'
                                }`}
                            >
                                <option value="web">Web</option>
                                <option value="api">API</option>
                            </select>
                            {errors.guard_name && (
                                <p className="mt-1 text-sm text-red-600">{errors.guard_name}</p>
                            )}
                        </div>

                        {/* Current Values */}
                        <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                            <h3 className="text-sm font-medium text-gray-700">Current Values</h3>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-2">
                                    <Shield className="w-4 h-4 text-blue-500" />
                                    <span className="text-sm text-gray-600">Module:</span>
                                    <Badge variant="outline" className="capitalize">
                                        {getModuleName(permission.name)}
                                    </Badge>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <span className="text-sm text-gray-600">Guard:</span>
                                    <Badge variant="secondary">
                                        {permission.guard_name}
                                    </Badge>
                                </div>
                            </div>
                        </div>

                        {/* Form Actions */}
                        <div className="flex justify-end space-x-3 pt-4 border-t">
                            <Link
                                href={route('permissions.index')}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                            >
                                Cancel
                            </Link>
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center disabled:opacity-50"
                            >
                                <Save className="w-4 h-4 mr-2" />
                                {isSubmitting ? 'Updating...' : 'Update Permission'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
