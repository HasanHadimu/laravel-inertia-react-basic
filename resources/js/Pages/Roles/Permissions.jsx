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
    Lock,
    Globe,
    Users,
    UserPlus,
    UserCheck,
    Mail,
    Calendar
} from 'lucide-react';
import Sidebar from "@/Components/Sidebar";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/Components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";

export default function Permissions({
    role,
    rolePermissions,
    groupedPermissions,
    users // Tambahkan props users
}) {
    const [selectedPermissions, setSelectedPermissions] = useState([]);
    const [isSaving, setIsSaving] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedModules, setExpandedModules] = useState({});
    const [selectAllModules, setSelectAllModules] = useState(false);

    // State untuk assign user
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [userSearchTerm, setUserSearchTerm] = useState('');
    const [isAssigning, setIsAssigning] = useState(false);
    const [assignSuccess, setAssignSuccess] = useState(false);

    // Initialize selected permissions from props
    useEffect(() => {
        if (rolePermissions && rolePermissions.length > 0) {
            setSelectedPermissions(rolePermissions);
        }
    }, [rolePermissions]);

    // Calculate stats
    const totalPermissions = Object.values(groupedPermissions).flat().length;
    const selectedCount = selectedPermissions.length;

    // Check if all permissions are selected
    useEffect(() => {
        const allPermissions = Object.values(groupedPermissions).flat().map(p => p.name);
        const allSelected = allPermissions.every(p => selectedPermissions.includes(p));
        setSelectAllModules(allSelected);
    }, [selectedPermissions, groupedPermissions]);

    // Filter permissions based on search
    const filterPermissions = (permissions) => {
        if (!searchTerm) return permissions;
        return permissions.filter(perm =>
            perm.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    };

    // Filter users based on search
    const filterUsers = (users) => {
        if (!userSearchTerm) return users;
        return users.filter(user =>
            user.name.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(userSearchTerm.toLowerCase())
        );
    };

    const handlePermissionToggle = (permissionName) => {
        setSelectedPermissions(prev => {
            if (prev.includes(permissionName)) {
                return prev.filter(p => p !== permissionName);
            } else {
                return [...prev, permissionName];
            }
        });
    };

    const handleSelectAll = (modulePermissions) => {
        const modulePermissionNames = modulePermissions.map(p => p.name);
        const allSelected = modulePermissionNames.every(p => selectedPermissions.includes(p));

        if (allSelected) {
            setSelectedPermissions(prev =>
                prev.filter(p => !modulePermissionNames.includes(p))
            );
        } else {
            setSelectedPermissions(prev => {
                const newPermissions = [...prev];
                modulePermissionNames.forEach(p => {
                    if (!newPermissions.includes(p)) {
                        newPermissions.push(p);
                    }
                });
                return newPermissions;
            });
        }
    };

    const handleSelectAllModules = () => {
        const allPermissionNames = Object.values(groupedPermissions)
            .flat()
            .map(p => p.name);

        if (selectAllModules) {
            setSelectedPermissions([]);
        } else {
            setSelectedPermissions(allPermissionNames);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSaving(true);

        router.put(route('roles.update', role.id), {
            name: role.name,
            permissions: selectedPermissions
        }, {
            onSuccess: () => {
                setIsSaving(false);
                router.get(route('roles.index'));
            },
            onError: () => {
                setIsSaving(false);
            }
        });
    };

    // Handle assign users to role
    const handleAssignUsers = () => {
        if (selectedUsers.length === 0) return;

        setIsAssigning(true);
        setAssignSuccess(false);

        router.post(route('roles.assign-users', role.id), {
            users: selectedUsers
        }, {
            onSuccess: () => {
                setIsAssigning(false);
                setAssignSuccess(true);
                setSelectedUsers([]);
                setTimeout(() => {
                    setShowAssignModal(false);
                    setAssignSuccess(false);
                }, 1500);
            },
            onError: () => {
                setIsAssigning(false);
            }
        });
    };

    const toggleUserSelection = (userId) => {
        setSelectedUsers(prev =>
            prev.includes(userId)
                ? prev.filter(id => id !== userId)
                : [...prev, userId]
        );
    };

    const selectAllUsers = () => {
        if (selectedUsers.length === filterUsers(users).length) {
            setSelectedUsers([]);
        } else {
            setSelectedUsers(filterUsers(users).map(u => u.id));
        }
    };

    const toggleModule = (module) => {
        setExpandedModules(prev => ({
            ...prev,
            [module]: !prev[module]
        }));
    };

    const expandAll = () => {
        const allExpanded = {};
        Object.keys(groupedPermissions).forEach(module => {
            allExpanded[module] = true;
        });
        setExpandedModules(allExpanded);
    };

    const collapseAll = () => {
        setExpandedModules({});
    };

    // Get user initials for avatar
    const getUserInitials = (name) => {
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />

            <div className="flex-1 p-4 md:p-8" style={{ marginLeft: '16rem', width: 'calc(100% - 16rem)' }}>
                {/* Header */}
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => router.get(route('roles.index'))}
                            className="p-2 hover:bg-gray-100 rounded-lg transition"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-600" />
                        </button>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-2xl font-bold text-gray-800 capitalize">
                                    {role.name}
                                </h1>
                                <Badge variant="outline" className="capitalize">
                                    <Shield className="w-3 h-3 mr-1" />
                                    Role
                                </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">
                                Manage permissions and assign users to this role
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        {/* Assign Users Button */}
                        <Dialog open={showAssignModal} onOpenChange={setShowAssignModal}>
                            <DialogTrigger asChild>
                                <Button
                                    variant="outline"
                                    className="border-green-500 text-green-600 hover:bg-green-50"
                                >
                                    <UserPlus className="w-4 h-4 mr-2" />
                                    Assign to Users
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[600px]">
                                <DialogHeader>
                                    <DialogTitle className="flex items-center gap-2">
                                        <UserPlus className="w-5 h-5 text-green-600" />
                                        Assign Role: {role.name}
                                    </DialogTitle>
                                    <DialogDescription>
                                        Select users to assign this role. Selected users will receive all permissions of this role.
                                    </DialogDescription>
                                </DialogHeader>

                                {/* User Search */}
                                <div className="relative my-4">
                                    <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search users by name or email..."
                                        value={userSearchTerm}
                                        onChange={(e) => setUserSearchTerm(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2 border rounded-lg"
                                    />
                                </div>

                                {/* User List */}
                                <div className="max-h-[300px] overflow-y-auto border rounded-lg">
                                    <div className="p-2 bg-gray-50 border-b flex justify-between items-center">
                                        <span className="text-sm font-medium">
                                            {filterUsers(users).length} users found
                                        </span>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={selectAllUsers}
                                            className="text-xs"
                                        >
                                            {selectedUsers.length === filterUsers(users).length
                                                ? 'Deselect All'
                                                : 'Select All'}
                                        </Button>
                                    </div>
                                    {filterUsers(users).map(user => (
                                        <label
                                            key={user.id}
                                            className={`flex items-center p-3 border-b last:border-b-0 cursor-pointer hover:bg-gray-50 ${
                                                selectedUsers.includes(user.id) ? 'bg-green-50' : ''
                                            }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={selectedUsers.includes(user.id)}
                                                onChange={() => toggleUserSelection(user.id)}
                                                className="mr-3 rounded text-green-600"
                                            />
                                            <Avatar className="h-8 w-8 mr-3">
                                                <AvatarImage src={user.avatar} />
                                                <AvatarFallback className="bg-green-100 text-green-700">
                                                    {getUserInitials(user.name)}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium">{user.name}</p>
                                                <p className="text-xs text-gray-500">{user.email}</p>
                                            </div>
                                            {user.roles?.includes(role.name) && (
                                                <Badge variant="secondary" className="ml-2">
                                                    Already assigned
                                                </Badge>
                                            )}
                                        </label>
                                    ))}
                                </div>

                                <DialogFooter className="mt-4">
                                    <Button
                                        variant="outline"
                                        onClick={() => setShowAssignModal(false)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        onClick={handleAssignUsers}
                                        disabled={selectedUsers.length === 0 || isAssigning}
                                        className="bg-green-600 hover:bg-green-700"
                                    >
                                        {isAssigning ? (
                                            'Assigning...'
                                        ) : assignSuccess ? (
                                            <>
                                                <Check className="w-4 h-4 mr-2" />
                                                Assigned!
                                            </>
                                        ) : (
                                            <>
                                                <UserCheck className="w-4 h-4 mr-2" />
                                                Assign to {selectedUsers.length} User{selectedUsers.length !== 1 ? 's' : ''}
                                            </>
                                        )}
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>

                        {/* Save Permissions Button */}
                        <Button
                            onClick={handleSubmit}
                            disabled={isSaving}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center disabled:opacity-50"
                        >
                            <Save className="w-4 h-4 mr-2" />
                            {isSaving ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total Permissions</p>
                                <p className="text-2xl font-bold text-gray-800">{totalPermissions}</p>
                            </div>
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Shield className="w-5 h-5 text-blue-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Selected</p>
                                <p className="text-2xl font-bold text-green-600">{selectedCount}</p>
                            </div>
                            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                <Check className="w-5 h-5 text-green-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Remaining</p>
                                <p className="text-2xl font-bold text-orange-600">
                                    {totalPermissions - selectedCount}
                                </p>
                            </div>
                            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                                <X className="w-5 h-5 text-orange-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Users with Role</p>
                                <p className="text-2xl font-bold text-purple-600">
                                    {users?.filter(u => u.roles?.includes(role.name)).length || 0}
                                </p>
                            </div>
                            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                <Users className="w-5 h-5 text-purple-600" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Users with this role (mini list) */}
                {users && users.filter(u => u.roles?.includes(role.name)).length > 0 && (
                    <div className="bg-white rounded-xl shadow-md p-4 mb-6">
                        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                            <Users className="w-4 h-4 mr-2 text-purple-500" />
                            Users with this role
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {users
                                .filter(u => u.roles?.includes(role.name))
                                .slice(0, 5)
                                .map(user => (
                                    <Badge key={user.id} variant="secondary" className="px-3 py-1">
                                        <Avatar className="h-4 w-4 mr-1">
                                            <AvatarFallback className="text-[8px]">
                                                {getUserInitials(user.name)}
                                            </AvatarFallback>
                                        </Avatar>
                                        {user.name}
                                    </Badge>
                                ))}
                            {users.filter(u => u.roles?.includes(role.name)).length > 5 && (
                                <Badge variant="outline" className="px-3 py-1">
                                    +{users.filter(u => u.roles?.includes(role.name)).length - 5} more
                                </Badge>
                            )}
                        </div>
                    </div>
                )}

                {/* Search and Actions */}
                <div className="bg-white rounded-xl shadow-md p-4 mb-6">
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                        <div className="relative flex-1 w-full">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search permissions..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>

                        <div className="flex gap-2 w-full sm:w-auto">
                            <Button
                                onClick={expandAll}
                                variant="outline"
                                className="text-sm"
                            >
                                Expand All
                            </Button>
                            <Button
                                onClick={collapseAll}
                                variant="outline"
                                className="text-sm"
                            >
                                Collapse All
                            </Button>
                            <Button
                                onClick={handleSelectAllModules}
                                className={`text-sm ${
                                    selectAllModules
                                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        : 'bg-blue-600 text-white hover:bg-blue-700'
                                }`}
                            >
                                {selectAllModules ? 'Deselect All' : 'Select All'}
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Permissions Grid */}
                <div className="bg-white rounded-xl shadow-md p-6">
                    {Object.entries(groupedPermissions).length === 0 ? (
                        <div className="text-center py-12">
                            <Shield className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                            <p className="text-gray-500">No permissions available</p>
                            <Button
                                onClick={() => router.get(route('permissions.create'))}
                                className="mt-4"
                            >
                                Create Permission
                            </Button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {Object.entries(groupedPermissions).map(([module, permissions]) => {
                                const filteredPermissions = filterPermissions(permissions);
                                if (filteredPermissions.length === 0 && searchTerm) return null;

                                const moduleSelectedCount = filteredPermissions.filter(
                                    p => selectedPermissions.includes(p.name)
                                ).length;

                                const isModuleExpanded = expandedModules[module] !== false;

                                return (
                                    <div key={module} className="border rounded-lg overflow-hidden">
                                        {/* Module Header */}
                                        <div
                                            className="flex items-center justify-between p-4 bg-gray-50 cursor-pointer hover:bg-gray-100"
                                            onClick={() => toggleModule(module)}
                                        >
                                            <div className="flex items-center space-x-3">
                                                {isModuleExpanded ? (
                                                    <ChevronDown className="w-5 h-5 text-gray-500" />
                                                ) : (
                                                    <ChevronRight className="w-5 h-5 text-gray-500" />
                                                )}
                                                <div>
                                                    <h3 className="font-semibold text-gray-800 capitalize flex items-center">
                                                        <Shield className="w-4 h-4 mr-2 text-blue-500" />
                                                        {module}
                                                    </h3>
                                                    <p className="text-xs text-gray-500 mt-1">
                                                        {moduleSelectedCount}/{filteredPermissions.length} permissions selected
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center space-x-4">
                                                {/* Progress bar */}
                                                <div className="hidden sm:block w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-blue-500 transition-all duration-300"
                                                        style={{ width: `${(moduleSelectedCount / filteredPermissions.length) * 100}%` }}
                                                    />
                                                </div>

                                                <Button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleSelectAll(filteredPermissions);
                                                    }}
                                                    variant="ghost"
                                                    size="sm"
                                                    className="text-xs"
                                                >
                                                    {filteredPermissions.every(p => selectedPermissions.includes(p.name))
                                                        ? 'Deselect All'
                                                        : 'Select All'}
                                                </Button>
                                            </div>
                                        </div>

                                        {/* Module Content */}
                                        {isModuleExpanded && (
                                            <div className="p-4">
                                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                                    {filteredPermissions.map((permission) => (
                                                        <label
                                                            key={permission.id}
                                                            className={`
                                                                flex items-center space-x-3 p-3 rounded-lg border cursor-pointer
                                                                transition-all duration-200
                                                                ${selectedPermissions.includes(permission.name)
                                                                    ? 'bg-blue-50 border-blue-200 hover:bg-blue-100'
                                                                    : 'hover:bg-gray-50 border-gray-200'
                                                                }
                                                            `}
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                checked={selectedPermissions.includes(permission.name)}
                                                                onChange={() => handlePermissionToggle(permission.name)}
                                                                className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                                                            />
                                                            <span className="text-sm text-gray-700 flex-1">
                                                                {permission.name}
                                                            </span>
                                                            {selectedPermissions.includes(permission.name) && (
                                                                <Check className="w-4 h-4 text-green-500" />
                                                            )}
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Summary Bar */}
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                                <Users className="w-4 h-4 text-blue-600" />
                                <span className="text-sm text-blue-700">
                                    Role: <span className="font-semibold capitalize">{role.name}</span>
                                </span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Lock className="w-4 h-4 text-blue-600" />
                                <span className="text-sm text-blue-700">
                                    Guard: <span className="font-semibold">{role.guard_name || 'web'}</span>
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center space-x-3">
                            <span className="text-sm text-blue-700">
                                {selectedCount} permission{selectedCount !== 1 ? 's' : ''} selected
                            </span>
                            <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">
                                {((selectedCount / totalPermissions) * 100).toFixed(1)}% of total
                            </span>
                        </div>
                    </div>

                    {/* Quick actions */}
                    <div className="mt-3 flex flex-wrap gap-2">
                        <Button
                            onClick={() => setSelectedPermissions([])}
                            variant="outline"
                            size="sm"
                            className="text-xs"
                            disabled={selectedCount === 0}
                        >
                            Clear All
                        </Button>
                        <Button
                            onClick={() => {
                                const viewPermissions = Object.values(groupedPermissions)
                                    .flat()
                                    .filter(p => p.name.startsWith('view '))
                                    .map(p => p.name);
                                setSelectedPermissions(viewPermissions);
                            }}
                            variant="outline"
                            size="sm"
                            className="text-xs"
                        >
                            Select View Only
                        </Button>
                        <Button
                            onClick={() => {
                                const crudPermissions = Object.values(groupedPermissions)
                                    .flat()
                                    .filter(p => {
                                        const action = p.name.split(' ')[0];
                                        return ['create', 'view', 'edit', 'update', 'delete'].includes(action);
                                    })
                                    .map(p => p.name);
                                setSelectedPermissions(crudPermissions);
                            }}
                            variant="outline"
                            size="sm"
                            className="text-xs"
                        >
                            Select All CRUD
                        </Button>
                    </div>
                </div>

                {/* Warning for system roles */}
                {role.name === 'super-admin' && (
                    <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-xs text-yellow-700 flex items-center">
                            <Shield className="w-4 h-4 mr-2 text-yellow-600" />
                            Super Admin role typically has all permissions. Changing these may affect system functionality.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
