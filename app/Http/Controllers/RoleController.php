<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RoleController extends Controller
{
    /**
     * Helper: Get all permissions grouped by module
     */
    private function getGroupedPermissions()
    {
        $permissions = Permission::all();

        return $permissions->groupBy(function ($permission) {
            $parts = explode(' ', $permission->name);
            return count($parts) > 1 ? $parts[0] : 'general';
        })->map(function ($group) {
            return $group->map(function ($permission) {
                return [
                    'id' => $permission->id,
                    'name' => $permission->name,
                    'guard_name' => $permission->guard_name,
                ];
            })->values();
        });
    }

    /**
     * Display a listing of roles.
     */
    public function index()
    {
        $roles = Role::withCount('users')
            ->with('permissions')
            ->get()
            ->map(function ($role) {
                return [
                    'id' => $role->id,
                    'name' => $role->name,
                    'guard_name' => $role->guard_name,
                    'users_count' => $role->users_count,
                    'permissions' => $role->permissions->map(function ($permission) {
                        return [
                            'id' => $permission->id,
                            'name' => $permission->name,
                        ];
                    }),
                    'is_system' => in_array($role->name, ['super-admin', 'admin']),
                    'is_active' => true,
                    'created_at' => $role->created_at?->format('Y-m-d H:i:s'),
                ];
            });

        return Inertia::render('Roles/Index', [
            'roles' => $roles
        ]);
    }

    /**
     * Show form for creating new role.
     */
    public function create()
    {
        return Inertia::render('Roles/Create', [
            'permissions' => $this->getGroupedPermissions()
        ]);
    }

    /**
     * Store a newly created role.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|unique:roles,name',
            'permissions' => 'nullable|array'
        ]);

        // Create role
        $role = Role::create([
            'name' => $request->name,
            'guard_name' => 'web'
        ]);

        // Assign permissions if any
        if ($request->has('permissions') && !empty($request->permissions)) {
            $role->syncPermissions($request->permissions);
        }

        return redirect()->route('roles.index')
            ->with('message', 'Role created successfully');
    }

    /**
     * Display the specified role.
     */
    public function show($id)
    {
        $role = Role::with('permissions')->findOrFail($id);

        return Inertia::render('Roles/Show', [
            'role' => [
                'id' => $role->id,
                'name' => $role->name,
                'guard_name' => $role->guard_name,
                'permissions' => $role->permissions->map(function ($permission) {
                    return [
                        'id' => $permission->id,
                        'name' => $permission->name,
                    ];
                }),
                'created_at' => $role->created_at?->format('Y-m-d H:i:s'),
            ]
        ]);
    }

    /**
     * Show form for editing role.
     */
    public function edit($id)
    {
        $role = Role::with('permissions')->findOrFail($id);

        return Inertia::render('Roles/Edit', [
            'role' => [
                'id' => $role->id,
                'name' => $role->name,
                'guard_name' => $role->guard_name,
            ],
            'permissions' => $this->getGroupedPermissions(),
            'rolePermissions' => $role->permissions->pluck('name')
        ]);
    }

    /**
     * Update the specified role.
     */
    public function update(Request $request, $id)
    {
        $role = Role::findOrFail($id);

        $request->validate([
            'name' => 'required|string|unique:roles,name,' . $role->id,
            'permissions' => 'nullable|array'
        ]);

        // Update role name
        $role->update([
            'name' => $request->name
        ]);

        // Sync permissions
        if ($request->has('permissions')) {
            $role->syncPermissions($request->permissions);
        }

        return redirect()->route('roles.index')
            ->with('message', 'Role updated successfully');
    }

    /**
     * Remove the specified role.
     */
    public function destroy($id)
    {
        $role = Role::findOrFail($id);

        // Prevent deleting super-admin
        if ($role->name === 'super-admin') {
            return back()->with('error', 'Super Admin role cannot be deleted');
        }

        $role->delete();

        return redirect()->route('roles.index')
            ->with('message', 'Role deleted successfully');
    }

    /**
     * Manage permissions for specific role.
     */
    public function permissions($id)
    {
        $role = Role::with('permissions')->findOrFail($id);

        // Ambil semua users untuk keperluan assign
        $users = User::with('roles')->get()->map(function ($user) {
            return [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'avatar' => $user->avatar,
                'roles' => $user->roles->pluck('name')->toArray(),
            ];
        });

        return Inertia::render('Roles/Permissions', [
            'role' => [
                'id' => $role->id,
                'name' => $role->name,
                'guard_name' => $role->guard_name,
            ],
            'rolePermissions' => $role->permissions->pluck('name'),
            'groupedPermissions' => $this->getGroupedPermissions(),
            'users' => $users // Kirim data users ke view
        ]);
    }

    // Tambahkan method ini
    public function assignUsers(Request $request, $id)
    {
        $role = Role::findOrFail($id);

        $request->validate([
            'users' => 'required|array',
            'users.*' => 'exists:users,id'
        ]);

        $assignedCount = 0;
        foreach ($request->users as $userId) {
            $user = User::find($userId);

            // Cek apakah user sudah punya role ini
            if (!$user->hasRole($role->name)) {
                $user->assignRole($role->name);
                $assignedCount++;
            }
        }

        return redirect()->back()->with(
            'success',
            "{$assignedCount} user(s) assigned to role '{$role->name}' successfully"
        );
    }


}
