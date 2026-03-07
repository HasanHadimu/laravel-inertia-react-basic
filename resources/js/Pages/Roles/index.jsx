import { useState, useEffect } from 'react'
import { Link, router } from '@inertiajs/react'
import { MoreHorizontal, Eye, Pencil, Trash2, Shield, Users, Lock } from 'lucide-react'
import Sidebar from "@/Components/Sidebar"
import { DataTable } from "@/Components/DataTable/DataTable"
import { DataTableColumnHeader } from "@/Components/DataTable/DataTableColumnHeader"
import { Button } from "@/Components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu"
import { Badge } from "@/Components/ui/badge"

export default function Roles({ roles, flash }) {
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedRole, setSelectedRole] = useState(null)
  const [isMobile, setIsMobile] = useState(false)

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const getRoleBadgeColor = (roleName) => {
    const colors = {
      'admin': 'bg-purple-100 text-purple-700 border-purple-200',
      'super-admin': 'bg-red-100 text-red-700 border-red-200',
      'teacher': 'bg-blue-100 text-blue-700 border-blue-200',
      'student': 'bg-green-100 text-green-700 border-green-200',
      'parent': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'staff': 'bg-gray-100 text-gray-700 border-gray-200'
    }
    return colors[roleName?.toLowerCase()] || 'bg-gray-100 text-gray-700 border-gray-200'
  }

  const handleDelete = (role) => {
    setSelectedRole(role)
    setShowDeleteModal(true)
  }

  const confirmDelete = () => {
    if (selectedRole) {
      router.delete(route('roles.destroy', selectedRole.id), {
        onSuccess: () => {
          setShowDeleteModal(false)
          setSelectedRole(null)
        }
      })
    }
  }

  // Format permissions for display
  const formatPermissions = (permissions) => {
    if (!permissions || permissions.length === 0) return '-'

    const grouped = permissions.slice(0, 3).map(p => p.name.split(' ')[1] || p.name)
    const remaining = permissions.length - 3

    return (
      <div className="flex flex-wrap gap-1">
        {grouped.map((perm, idx) => (
          <Badge key={idx} variant="outline" className="text-xs">
            {perm}
          </Badge>
        ))}
        {remaining > 0 && (
          <Badge variant="secondary" className="text-xs">
            +{remaining} more
          </Badge>
        )}
      </div>
    )
  }

  // Responsive columns - hide some on mobile
  const columns = [
    {
      accessorKey: "icon",
      header: "",
      cell: ({ row }) => {
        const roleName = row.original.name
        const iconColors = {
          'admin': 'bg-purple-100 text-purple-600',
          'super-admin': 'bg-red-100 text-red-600',
          'teacher': 'bg-blue-100 text-blue-600',
          'student': 'bg-green-100 text-green-600',
          'parent': 'bg-yellow-100 text-yellow-600',
          'staff': 'bg-gray-100 text-gray-600'
        }
        const colorClass = iconColors[roleName?.toLowerCase()] || 'bg-gray-100 text-gray-600'

        return (
          <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg ${colorClass} flex items-center justify-center`}>
            <Shield className="w-4 h-4 md:w-5 md:h-5" />
          </div>
        )
      },
    },
    {
      accessorKey: "name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Role Name" />
      ),
      cell: ({ row }) => (
        <div>
          <div className="font-medium capitalize truncate max-w-[100px] md:max-w-none">
            {row.getValue("name")}
          </div>
          <div className="text-xs text-gray-500 md:hidden">
            {row.original.users_count || 0} users
          </div>
        </div>
      ),
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => (
        <span className="text-xs md:text-sm text-gray-600">
          {row.getValue("description") || '-'}
        </span>
      ),
      // Hide on mobile
      meta: { hideOnMobile: true },
    },
    {
      accessorKey: "permissions",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Permissions" />
      ),
      cell: ({ row }) => formatPermissions(row.original.permissions),
      // Hide on mobile
      meta: { hideOnMobile: true },
    },
    {
      accessorKey: "users_count",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Users" />
      ),
      cell: ({ row }) => {
        const count = row.getValue("users_count") || 0
        return (
          <Badge variant="secondary" className="text-xs px-2 py-0.5">
            <Users className="w-3 h-3 mr-1" />
            {count} users
          </Badge>
        )
      },
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => {
        const type = row.original.is_system ? 'System' : 'Custom'
        return (
          <Badge
            variant={type === 'System' ? 'default' : 'secondary'}
            className="text-xs px-2 py-0.5"
          >
            {type}
          </Badge>
        )
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.original.is_active ? 'Active' : 'Inactive'
        return (
          <Badge
            variant={status === 'Active' ? 'success' : 'destructive'}
            className="text-xs px-2 py-0.5"
          >
            {status}
          </Badge>
        )
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const role = row.original

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-7 w-7 md:h-8 md:w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-3 w-3 md:h-4 md:w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-36 md:w-40">
              <DropdownMenuLabel className="text-xs md:text-sm">Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => router.get(route('roles.show', role.id))}
                className="text-xs md:text-sm"
              >
                <Eye className="mr-2 h-3 w-3 md:h-4 md:w-4" />
                Details
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => router.get(route('roles.edit', role.id))}
                className="text-xs md:text-sm"
              >
                <Pencil className="mr-2 h-3 w-3 md:h-4 md:w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => router.get(route('roles.permissions', role.id))}
                className="text-xs md:text-sm"
              >
                <Lock className="mr-2 h-3 w-3 md:h-4 md:w-4" />
                Permissions
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {!role.is_system && (
                <DropdownMenuItem
                  onClick={() => handleDelete(role)}
                  className="text-red-600 text-xs md:text-sm"
                >
                  <Trash2 className="mr-2 h-3 w-3 md:h-4 md:w-4" />
                  Delete
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  // Filter columns for mobile
  const responsiveColumns = isMobile
    ? columns.filter(col => !col.meta?.hideOnMobile)
    : columns

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      {/* Main Content - Responsive padding and margin */}
      <div
        className={`
          flex-1 bg-gray-50 min-h-screen transition-all duration-300
          ${isMobile ? 'p-3' : 'p-4 md:p-8'}
        `}
        style={{
          marginLeft: isMobile ? 0 : '16rem',
          width: isMobile ? '100%' : 'calc(100% - 16rem)'
        }}
        id="main-content"
      >
        {/* Flash Message - Responsive */}
        {flash?.message && (
          <div className="mb-3 md:mb-4 p-3 md:p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg text-sm md:text-base">
            {flash.message}
          </div>
        )}

        {/* Header with Add Button - Responsive */}
        <div className="mb-4 md:mb-8 flex flex-col sm:flex-row gap-3 sm:justify-between sm:items-center">
          <div>
            <h1 className="text-xl md:text-3xl font-bold text-gray-800">Roles & Permissions</h1>
            <p className="text-xs md:text-base text-gray-600 mt-1 md:mt-2">
              Manage user roles and their access permissions
            </p>
          </div>
          <Link
            href={route('roles.create')}
            className="px-3 py-2 md:px-4 md:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 flex items-center justify-center text-sm md:text-base w-full sm:w-auto"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Create Role
          </Link>
        </div>

        {/* Stats Cards - Responsive */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-8">
          <div className="bg-white rounded-lg p-3 md:p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm text-gray-600">Total Roles</p>
                <p className="text-lg md:text-2xl font-bold text-gray-800">{roles.length}</p>
              </div>
              <Shield className="w-6 h-6 md:w-8 md:h-8 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-3 md:p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm text-gray-600">System Roles</p>
                <p className="text-lg md:text-2xl font-bold text-gray-800">
                  {roles.filter(r => r.is_system).length}
                </p>
              </div>
              <Lock className="w-6 h-6 md:w-8 md:h-8 text-purple-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-3 md:p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm text-gray-600">Custom Roles</p>
                <p className="text-lg md:text-2xl font-bold text-gray-800">
                  {roles.filter(r => !r.is_system).length}
                </p>
              </div>
              <Users className="w-6 h-6 md:w-8 md:h-8 text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-3 md:p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm text-gray-600">Active Roles</p>
                <p className="text-lg md:text-2xl font-bold text-gray-800">
                  {roles.filter(r => r.is_active).length}
                </p>
              </div>
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-green-100 flex items-center justify-center">
                <div className="w-2 h-2 md:w-3 md:h-3 bg-green-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Data Table - Responsive */}
        <div className="bg-white rounded-xl shadow-md p-3 md:p-6 overflow-x-auto">
          <DataTable columns={responsiveColumns} data={roles} />
        </div>

        {/* Mobile Info */}
        {isMobile && (
          <div className="mt-3 text-xs text-gray-500 text-center">
            Total {roles.length} roles • Swipe to see more
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal - Responsive */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-4 md:p-6">
              <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 mx-auto bg-red-100 rounded-full">
                <svg className="w-5 h-5 md:w-6 md:h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="mt-3 md:mt-4 text-base md:text-lg font-medium text-gray-900 text-center">
                Delete Role
              </h3>
              <p className="mt-2 text-xs md:text-sm text-gray-500 text-center">
                Are you sure you want to delete role{' '}
                <span className="font-semibold capitalize">{selectedRole?.name}</span>?
              </p>
              {selectedRole?.users_count > 0 && (
                <p className="mt-2 text-xs md:text-sm text-red-600 text-center">
                  This role has {selectedRole.users_count} assigned users. They may lose access.
                </p>
              )}
              <div className="mt-4 md:mt-6 flex justify-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setShowDeleteModal(false)}
                  className="text-xs md:text-sm px-3 py-1.5 md:px-4 md:py-2"
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={confirmDelete}
                  className="text-xs md:text-sm px-3 py-1.5 md:px-4 md:py-2"
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
