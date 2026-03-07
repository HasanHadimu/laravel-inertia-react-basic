import { Link, router } from '@inertiajs/react';
import { ArrowLeft, Edit, Trash2, Shield, Calendar, Tag, Globe } from 'lucide-react';
import Sidebar from "@/Components/Sidebar";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { useState } from 'react';

export default function Show({ permission }) {
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const handleDelete = () => {
        router.delete(route('permissions.destroy', permission.id), {
            onSuccess: () => {
                router.get(route('permissions.index'));
            }
        });
    };

    const getModuleName = (permissionName) => {
        const parts = permissionName.split(' ');
        return parts.length > 1 ? parts[0] : 'general';
    };

    const getActionName = (permissionName) => {
        const parts = permissionName.split(' ');
        return parts.length > 1 ? parts.slice(1).join(' ') : permissionName;
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />

            <div className="flex-1 p-4 md:p-8" style={{ marginLeft: '16rem', width: 'calc(100% - 16rem)' }}>
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Link
                            href={route('permissions.index')}
                            className="p-2 hover:bg-gray-100 rounded-lg transition"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-600" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">Permission Details</h1>
                            <p className="text-sm text-gray-600 mt-1">
                                View detailed information about this permission
                            </p>
                        </div>
                    </div>

                    <div className="flex space-x-2">
                        <Link
                            href={route('permissions.edit', permission.id)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center"
                        >
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                        </Link>
                        <Button
                            onClick={() => setShowDeleteModal(true)}
                            variant="destructive"
                            className="px-4 py-2"
                        >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                        </Button>
                    </div>
                </div>

                {/* Permission Details */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Info */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-xl shadow-md p-6">
                            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                                <Shield className="w-5 h-5 mr-2 text-blue-500" />
                                Permission Information
                            </h2>

                            <div className="space-y-4">
                                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                                    <Tag className="w-5 h-5 text-gray-400 mt-0.5" />
                                    <div className="flex-1">
                                        <p className="text-sm text-gray-500">Permission Name</p>
                                        <p className="text-base font-medium text-gray-900">{permission.name}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                                        <Globe className="w-5 h-5 text-gray-400 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-gray-500">Guard Name</p>
                                            <Badge variant="secondary" className="mt-1">
                                                {permission.guard_name}
                                            </Badge>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                                        <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-gray-500">Created At</p>
                                            <p className="text-sm font-medium text-gray-900">
                                                {new Date(permission.created_at).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Info */}
                    <div className="space-y-6">
                        {/* Module Info */}
                        <div className="bg-white rounded-xl shadow-md p-6">
                            <h3 className="text-md font-semibold text-gray-800 mb-4">Module Information</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center py-2 border-b">
                                    <span className="text-sm text-gray-600">Module</span>
                                    <Badge variant="outline" className="capitalize">
                                        {getModuleName(permission.name)}
                                    </Badge>
                                </div>
                                <div className="flex justify-between items-center py-2 border-b">
                                    <span className="text-sm text-gray-600">Action</span>
                                    <span className="text-sm font-medium text-gray-900 capitalize">
                                        {getActionName(permission.name)}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center py-2">
                                    <span className="text-sm text-gray-600">ID</span>
                                    <span className="text-sm font-mono text-gray-500">#{permission.id}</span>
                                </div>
                            </div>
                        </div>

                        {/* Usage Info */}
                        <div className="bg-white rounded-xl shadow-md p-6">
                            <h3 className="text-md font-semibold text-gray-800 mb-4">Usage Information</h3>
                            <p className="text-sm text-gray-600 mb-3">
                                This permission is used in roles that require access to:
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                                    <span className="text-sm text-blue-700">View</span>
                                    <Badge variant="secondary" className="text-xs">
                                        {getModuleName(permission.name)} module
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Delete Confirmation Modal */}
                {showDeleteModal && (
                    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
                        <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
                            <div className="p-6">
                                <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full">
                                    <Trash2 className="w-6 h-6 text-red-600" />
                                </div>
                                <h3 className="mt-4 text-lg font-medium text-gray-900 text-center">
                                    Delete Permission
                                </h3>
                                <p className="mt-2 text-sm text-gray-500 text-center">
                                    Are you sure you want to delete permission{' '}
                                    <span className="font-semibold">{permission.name}</span>?
                                </p>
                                <p className="mt-2 text-xs text-red-600 text-center">
                                    This action cannot be undone. Roles using this permission will lose access.
                                </p>
                                <div className="mt-6 flex justify-center space-x-3">
                                    <Button
                                        variant="outline"
                                        onClick={() => setShowDeleteModal(false)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        variant="destructive"
                                        onClick={handleDelete}
                                    >
                                        Delete
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
