import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { ArrowLeft, Save, Shield } from 'lucide-react';
import Sidebar from "@/Components/Sidebar";
import { Button } from "@/Components/ui/button";

export default function Create({ flash }) {
    const [formData, setFormData] = useState({
        name: '',
        guard_name: 'web'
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

        router.post(route('permissions.store'), formData, {
            onSuccess: () => {
                setIsSubmitting(false);
            },
            onError: (errors) => {
                setErrors(errors);
                setIsSubmitting(false);
            }
        });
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
                        <h1 className="text-2xl font-bold text-gray-800">Create New Permission</h1>
                        <p className="text-sm text-gray-600 mt-1">
                            Add a new access permission to the system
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
                                placeholder="e.g., view users, create posts, edit settings"
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                    errors.name ? 'border-red-500' : 'border-gray-300'
                                }`}
                            />
                            {errors.name && (
                                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                            )}
                            <p className="mt-1 text-xs text-gray-500">
                                Use format: action-module (e.g., view users, create posts)
                            </p>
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

                        {/* Preview */}
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <h3 className="text-sm font-medium text-gray-700 mb-2">Preview</h3>
                            <div className="flex items-center space-x-2">
                                <Shield className="w-4 h-4 text-blue-500" />
                                <span className="text-sm text-gray-600">
                                    {formData.name || 'permission-name'}
                                    <span className="text-gray-400 mx-1">|</span>
                                    <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                                        {formData.guard_name}
                                    </span>
                                </span>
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
                                {isSubmitting ? 'Creating...' : 'Create Permission'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
