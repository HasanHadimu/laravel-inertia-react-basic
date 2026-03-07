<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class UserPermissionController extends Controller
{
    /**
     * Display user permissions page
     */
    public function index($id)
    {
        $user = User::with(['roles', 'permissions'])->findOrFail($id);

        // Get all permissions grouped by module
        $allPermissions = Permission::all()->groupBy(function ($perm) {
            $parts = explode(' ', $perm->name);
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

        // Get all roles
        $roles = Role::all();

        return Inertia::render('Users/Permissions', [
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'roles' => $user->roles->pluck('name'),
                'directPermissions' => $user->permissions->pluck('name'),
            ],
            'allPermissions' => $allPermissions,
            'allRoles' => $roles->map(function($role) {
                return [
                    'id' => $role->id,
                    'name' => $role->name,
                ];
            }),
            'groupedPermissions' => $allPermissions, // Reuse the same structure
        ]);
    }

    /**
     * Update user permissions
     */
    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $request->validate([
            'permissions' => 'nullable|array',
            'roles' => 'nullable|array',
        ]);

        // Sync roles
        if ($request->has('roles')) {
            $user->syncRoles($request->roles);
        }

        // Sync direct permissions
        if ($request->has('permissions')) {
            $user->syncPermissions($request->permissions);
        }

        return redirect()->back()->with('message', 'User permissions updated successfully');
    }

    /**
     * Get user's effective permissions (from roles + direct)
     */
    public function effectivePermissions($id)
    {
        $user = User::with(['roles', 'permissions'])->findOrFail($id);

        $rolePermissions = $user->getPermissionsViaRoles();
        $directPermissions = $user->permissions;

        $allPermissions = $rolePermissions->merge($directPermissions)->unique('id');

        return response()->json([
            'user' => $user->name,
            'role_permissions' => $rolePermissions->pluck('name'),
            'direct_permissions' => $directPermissions->pluck('name'),
            'effective_permissions' => $allPermissions->pluck('name'),
        ]);
    }
}
