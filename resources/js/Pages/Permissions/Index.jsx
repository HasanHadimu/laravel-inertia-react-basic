import React from 'react';
import Sidebar from "@/Components/Sidebar";
import { Link, router } from '@inertiajs/react';
import { Plus, Shield, Edit, Eye, Trash2 } from 'lucide-react';
import { Button } from "@/Components/ui/button";

export default function Index({ permissions }) {
    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 p-8" style={{ marginLeft: '16rem' }}>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Permissions</h1>
                    <Link href={route('permissions.create')}>
                        <Button>
                            <Plus className="w-4 h-4 mr-2" />
                            Create Permission
                        </Button>
                    </Link>
                </div>

                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Guard</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {permissions.map((permission) => (
                                <tr key={permission.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">{permission.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{permission.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{permission.guard_name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap space-x-2">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => router.get(route('permissions.show', permission.id))}
                                        >
                                            <Eye className="w-4 h-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => router.get(route('permissions.edit', permission.id))}
                                        >
                                            <Edit className="w-4 h-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => {
                                                if (confirm('Are you sure?')) {
                                                    router.delete(route('permissions.destroy', permission.id));
                                                }
                                            }}
                                        >
                                            <Trash2 className="w-4 h-4 text-red-500" />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
