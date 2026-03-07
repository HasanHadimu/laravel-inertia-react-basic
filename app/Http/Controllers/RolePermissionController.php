<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RolePermissionController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | HELPER
    |--------------------------------------------------------------------------
    */

    private function groupedPermissions()
    {
        return Permission::all()->groupBy(function ($perm) {
            return explode(' ', $perm->name)[0];
        });
    }

    /*
    |--------------------------------------------------------------------------
    | ROLE SECTION
    |--------------------------------------------------------------------------
    */

    public function index()
    {
        return Inertia::render('Roles/index', [
            'roles' => Role::withCount('users')
                ->with('permissions')
                ->get()
        ]);
    }

    public function create()
    {
        return Inertia::render('Roles/Create', [
            'permissions' => $this->groupedPermissions()
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|unique:roles,name',
            'permissions' => 'nullable|array'
        ]);

        $role = Role::create([
            'name' => $request->name,
            'guard_name' => 'web'
        ]);

        $role->syncPermissions($request->permissions ?? []);

        return redirect()
            ->route('roles.index')
            ->with('message', 'Role created successfully');
    }

    public function show($id)
    {
        $role = Role::with('permissions')->findOrFail($id);

        return Inertia::render('Roles/Show', [
            'role' => $role
        ]);
    }

    public function edit($id)
    {
        $role = Role::with('permissions')->findOrFail($id);

        return Inertia::render('Roles/Edit', [
            'role' => $role,
            'permissions' => $this->groupedPermissions(),
            'rolePermissions' => $role->permissions->pluck('name')
        ]);
    }

    public function update(Request $request, $id)
    {
        $role = Role::findOrFail($id);

        $request->validate([
            'name' => 'required|string|unique:roles,name,' . $role->id,
            'permissions' => 'nullable|array'
        ]);

        $role->update([
            'name' => $request->name
        ]);

        $role->syncPermissions($request->permissions ?? []);

        return redirect()
            ->route('roles.index')
            ->with('message', 'Role updated successfully');
    }

    public function destroy($id)
    {
        $role = Role::findOrFail($id);

        if ($role->name === 'super-admin') {
            return back()->with('error', 'Super Admin cannot be deleted');
        }

        $role->delete();

        return redirect()
            ->route('roles.index')
            ->with('message', 'Role deleted successfully');
    }


    /*
    |--------------------------------------------------------------------------
    | PERMISSION SECTION
    |--------------------------------------------------------------------------
    */

    public function permissionIndex()
    {
        return Inertia::render('Roles/Permission', [
            'permissions' => Permission::all()
        ]);
    }

    public function permissionCreate()
    {
        return Inertia::render('Permissions/Create');
    }

    public function permissionStore(Request $request)
    {
        $request->validate([
            'name' => 'required|string|unique:permissions,name',
            'guard_name' => 'required|string'
        ]);

        Permission::create([
            'name' => $request->name,
            'guard_name' => $request->guard_name
        ]);

        return redirect()
            ->route('permissions.index')
            ->with('message', 'Permission created successfully');
    }

    public function permissionShow($id)
    {
        $permission = Permission::findOrFail($id);

        return Inertia::render('Permissions/Show', [
            'permission' => $permission
        ]);
    }

    public function permissionEdit($id)
    {
        $permission = Permission::findOrFail($id);

        return Inertia::render('Permissions/Edit', [
            'permission' => $permission
        ]);
    }

    public function permissionUpdate(Request $request, $id)
    {
        $permission = Permission::findOrFail($id);

        $request->validate([
            'name' => 'required|string|unique:permissions,name,' . $permission->id,
            'guard_name' => 'required|string'
        ]);

        $permission->update([
            'name' => $request->name,
            'guard_name' => $request->guard_name
        ]);

        return redirect()
            ->route('permissions.index')
            ->with('message', 'Permission updated successfully');
    }

    public function permissionDestroy($id)
    {
        $permission = Permission::findOrFail($id);
        $permission->delete();

        return redirect()
            ->route('permissions.index')
            ->with('message', 'Permission deleted successfully');
    }
}
