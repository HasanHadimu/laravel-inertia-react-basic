import { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import {
    ArrowLeft,
    Save,
    Shield,
    Check,
    X,
    Search,
    ChevronDown,
    ChevronRight,
    User,
    Users,
    Lock,
    AlertCircle
} from 'lucide-react';
import Sidebar from "@/Components/Sidebar";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";

export default function UserPermissions({ user, allPermissions, allRoles, groupedPermissions }) {
    const [selectedRoles, setSelectedRoles] = useState(user.roles || []);
    const [selectedPermissions, setSelectedPermissions] = useState(user.directPermissions || []);
    const [isSaving, setIsSaving] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedModules, setExpandedModules] = useState({});
    const [activeTab, setActiveTab] = useState('roles'); // 'roles' or 'permissions'

    // Calculate stats
    const totalPermissions = Object.values(groupedPermissions).flat().length;
    const selectedCount = selectedPermissions.length;
    const selectedRolesCount = selectedRoles.length;

    // Filter permissions
    const filterPermissions = (permissions) => {
        if (!searchTerm) return permissions;
        return permissions.filter(perm =>
            perm.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    };

    // Filter roles
    const filterRoles = (roles) => {
        if (!searchTerm) return roles;
        return roles.filter(role =>
            role.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    };

    const handleRoleToggle = (roleName) => {
        setSelectedRoles(prev =>
            prev.includes(roleName)
                ? prev.filter(r => r !== roleName)
                : [...prev, roleName]
        );
    };

    const handlePermissionToggle = (permissionName) => {
        setSelectedPermissions(prev =>
            prev.includes(permissionName)
                ? prev.filter(p => p !== permissionName)
                : [...prev, permissionName]
        );
    };

    const handleSelectAllPermissions = (modulePermissions) => {
        const modulePermissionNames = modulePermissions.map(p => p.name);
        const allSelected = modulePermissionNames.every(p => selectedPermissions.includes(p));

        setSelectedPermissions(prev =>
            allSelected
                ? prev.filter(p => !modulePermissionNames.includes(p))
                : [...new Set([...prev, ...modulePermissionNames])]
        );
    };

    const handleSelectAllRoles = () => {
        const allRoleNames = allRoles.map(r => r.name);
        const allSelected = allRoleNames.every(r => selectedRoles.includes(r));

        setSelectedRoles(prev =>
            allSelected
                ? []
                : allRoleNames
        );
    };

    const handleSubmit = () => {
        setIsSaving(true);
        router.put(route('users.permissions.update', user.id), {
            roles: selectedRoles,
            permissions: selectedPermissions
        }, {
            onSuccess: () => {
                setIsSaving(false);
            },
            onError: (errors) => {
                console.error(errors);
                setIsSaving(false);
            }
        });
    };

    const toggleModule = (module) => {
        setExpandedModules(prev => ({
            ...prev,
            [module]: !prev[module]
        }));
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 p-8" style={{ marginLeft: '16rem' }}>
                {/* Header */}
                <div className="mb-6 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <button onClick={() => window.history.back()} className="p-2 hover:bg-gray-100 rounded">
                            <ArrowLeft className="w-5 h-5" />
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold">User Permissions</h1>
                            <p className="text-sm text-gray-600">
                                Manage permissions for <span className="font-semibold">{user.name}</span>
                            </p>
                        </div>
                    </div>
                    <Button onClick={handleSubmit} disabled={isSaving}>
                        <Save className="w-4 h-4 mr-2" />
                        {isSaving ? 'Saving...' : 'Save Changes'}
                    </Button>
                </div>

                {/* User Info Card */}
                <div className="bg-white rounded-lg shadow p-6 mb-6">
                    <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="w-8 h-8 text-blue-600" />
                        </div>
                        <div className="flex-1">
                            <h2 className="text-xl font-semibold">{user.name}</h2>
                            <p className="text-gray-600">{user.email}</p>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {user.roles.map(role => (
                                    <Badge key={role} variant="secondary" className="capitalize">
                                        {role}
                                    </Badge>
                                ))}
                                {user.directPermissions.length > 0 && (
                                    <Badge variant="outline" className="text-blue-600">
                                        {user.directPermissions.length} direct permissions
                                    </Badge>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg p-4 shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total System Permissions</p>
                                <p className="text-2xl font-bold">{totalPermissions}</p>
                            </div>
                            <Lock className="w-8 h-8 text-blue-500" />
                        </div>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Assigned Roles</p>
                                <p className="text-2xl font-bold text-purple-600">{selectedRolesCount}</p>
                            </div>
                            <Users className="w-8 h-8 text-purple-500" />
                        </div>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Direct Permissions</p>
                                <p className="text-2xl font-bold text-green-600">{selectedCount}</p>
                            </div>
                            <Shield className="w-8 h-8 text-green-500" />
                        </div>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Available Roles</p>
                                <p className="text-2xl font-bold text-orange-600">{allRoles.length}</p>
                            </div>
                            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                                <span className="text-orange-600 font-bold">R</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Info Alert */}
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
                    <div className="flex">
                        <AlertCircle className="w-5 h-5 text-blue-400 mr-2" />
                        <p className="text-sm text-blue-700">
                            <strong>Note:</strong> Users inherit permissions from their roles.
                            Direct permissions are added on top of role permissions.
                        </p>
                    </div>
                </div>

                {/* Tabs */}
                <div className="bg-white rounded-lg shadow mb-6">
                    <div className="border-b">
                        <nav className="flex">
                            <button
                                onClick={() => setActiveTab('roles')}
                                className={`px-6 py-3 text-sm font-medium ${
                                    activeTab === 'roles'
                                        ? 'border-b-2 border-purple-500 text-purple-600'
                                        : 'text-gray-500 hover:text-gray-700'
                                }`}
                            >
                                Role Assignment ({selectedRolesCount} selected)
                            </button>
                            <button
                                onClick={() => setActiveTab('permissions')}
                                className={`px-6 py-3 text-sm font-medium ${
                                    activeTab === 'permissions'
                                        ? 'border-b-2 border-blue-500 text-blue-600'
                                        : 'text-gray-500 hover:text-gray-700'
                                }`}
                            >
                                Direct Permissions ({selectedCount} selected)
                            </button>
                        </nav>
                    </div>

                    <div className="p-6">
                        {/* Search */}
                        <div className="relative mb-4">
                            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder={activeTab === 'permissions'
                                    ? "Search permissions..."
                                    : "Search roles..."
                                }
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border rounded-lg"
                            />
                        </div>

                        {/* Roles Tab */}
                        {activeTab === 'roles' && (
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-semibold">Available Roles</h3>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={handleSelectAllRoles}
                                    >
                                        {allRoles.every(r => selectedRoles.includes(r.name))
                                            ? 'Deselect All'
                                            : 'Select All'}
                                    </Button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                    {filterRoles(allRoles).map(role => (
                                        <label
                                            key={role.id}
                                            className={`flex items-center space-x-3 p-3 border rounded-lg cursor-pointer ${
                                                selectedRoles.includes(role.name)
                                                    ? 'bg-purple-50 border-purple-200'
                                                    : 'hover:bg-gray-50'
                                            }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={selectedRoles.includes(role.name)}
                                                onChange={() => handleRoleToggle(role.name)}
                                                className="w-4 h-4 text-purple-600 rounded"
                                            />
                                            <span className="text-sm font-medium capitalize flex-1">
                                                {role.name}
                                            </span>
                                            {selectedRoles.includes(role.name) && (
                                                <Check className="w-4 h-4 text-green-500" />
                                            )}
                                        </label>
                                    ))}
                                </div>
                                {filterRoles(allRoles).length === 0 && (
                                    <div className="text-center py-8 text-gray-500">
                                        No roles found matching "{searchTerm}"
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Permissions Tab */}
                        {activeTab === 'permissions' && (
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-semibold">Direct Permissions</h3>
                                    <Badge variant="secondary">
                                        {selectedCount}/{totalPermissions} selected
                                    </Badge>
                                </div>

                                {Object.entries(groupedPermissions).map(([module, permissions]) => {
                                    const filtered = filterPermissions(permissions);
                                    if (filtered.length === 0) return null;

                                    const moduleSelected = filtered.filter(p =>
                                        selectedPermissions.includes(p.name)
                                    ).length;
                                    const isExpanded = expandedModules[module] !== false;

                                    return (
                                        <div key={module} className="border rounded-lg overflow-hidden">
                                            <div
                                                className="flex items-center justify-between p-4 bg-gray-50 cursor-pointer"
                                                onClick={() => toggleModule(module)}
                                            >
                                                <div className="flex items-center space-x-2">
                                                    {isExpanded ? (
                                                        <ChevronDown className="w-5 h-5" />
                                                    ) : (
                                                        <ChevronRight className="w-5 h-5" />
                                                    )}
                                                    <h4 className="font-semibold capitalize">{module}</h4>
                                                    <Badge variant="secondary" className="ml-2">
                                                        {moduleSelected}/{filtered.length}
                                                    </Badge>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleSelectAllPermissions(filtered);
                                                    }}
                                                >
                                                    {filtered.every(p => selectedPermissions.includes(p.name))
                                                        ? 'Deselect All'
                                                        : 'Select All'}
                                                </Button>
                                            </div>

                                            {isExpanded && (
                                                <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                                    {filtered.map(permission => (
                                                        <label
                                                            key={permission.id}
                                                            className={`flex items-center space-x-2 p-2 border rounded cursor-pointer ${
                                                                selectedPermissions.includes(permission.name)
                                                                    ? 'bg-blue-50 border-blue-200'
                                                                    : 'hover:bg-gray-50'
                                                            }`}
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                checked={selectedPermissions.includes(permission.name)}
                                                                onChange={() => handlePermissionToggle(permission.name)}
                                                                className="rounded text-blue-600"
                                                            />
                                                            <span className="text-sm flex-1">{permission.name}</span>
                                                            {selectedPermissions.includes(permission.name) && (
                                                                <Check className="w-4 h-4 text-green-500" />
                                                            )}
                                                        </label>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>

                {/* Summary */}
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                                <User className="w-4 h-4 text-blue-600" />
                                <span className="text-sm text-blue-700">
                                    User: <span className="font-semibold">{user.name}</span>
                                </span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Users className="w-4 h-4 text-blue-600" />
                                <span className="text-sm text-blue-700">
                                    Roles: <span className="font-semibold">{selectedRolesCount}</span>
                                </span>
                            </div>
                        </div>
                        <div className="text-sm text-blue-700">
                            <span className="font-semibold">{selectedCount}</span> direct permissions •
                            <span className="font-semibold ml-1">{selectedRolesCount}</span> assigned roles
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
