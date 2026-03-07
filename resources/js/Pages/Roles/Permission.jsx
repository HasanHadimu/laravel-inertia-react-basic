import { useState, useEffect } from 'react'
import { Link, router } from '@inertiajs/react'
import { MoreHorizontal, Eye, Pencil, Trash2, Shield } from 'lucide-react'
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

export default function Permissions({ permissions, flash }) {
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedPermission, setSelectedPermission] = useState(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleDelete = (permission) => {
    setSelectedPermission(permission)
    setShowDeleteModal(true)
  }

  const confirmDelete = () => {
    if (selectedPermission) {
      router.delete(route('permissions.destroy', selectedPermission.id), {
        onSuccess: () => {
          setShowDeleteModal(false)
          setSelectedPermission(null)
        }
      })
    }
  }

  const columns = [
    {
      accessorKey: "icon",
      header: "",
      cell: () => (
        <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
          <Shield className="w-4 h-4 md:w-5 md:h-5" />
        </div>
      ),
    },
    {
      accessorKey: "name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Permission Name" />
      ),
      cell: ({ row }) => (
        <div className="font-medium capitalize">
          {row.getValue("name")}
        </div>
      ),
    },
    {
      accessorKey: "guard_name",
      header: "Guard",
      cell: ({ row }) => (
        <Badge variant="secondary">
          {row.getValue("guard_name")}
        </Badge>
      ),
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const permission = row.original

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>

              <DropdownMenuItem
                onClick={() => router.get(route('permissions.show', permission.id))}
              >
                <Eye className="mr-2 h-4 w-4" />
                Details
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => router.get(route('permissions.edit', permission.id))}
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                onClick={() => handleDelete(permission)}
                className="text-red-600"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 bg-gray-50 min-h-screen p-4 md:p-8 ml-0 md:ml-64">
        {flash?.message && (
          <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            {flash.message}
          </div>
        )}

        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              Permissions
            </h1>
            <p className="text-gray-600 mt-1">
              Manage system access permissions
            </p>
          </div>

          <Link
            href={route('permissions.create')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            + Create Permission
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
          <DataTable columns={columns} data={permissions} />
        </div>

        {/* Delete Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
              <h3 className="text-lg font-medium text-center">
                Delete Permission
              </h3>
              <p className="mt-2 text-sm text-gray-500 text-center">
                Are you sure you want to delete permission{" "}
                <span className="font-semibold">
                  {selectedPermission?.name}
                </span>?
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
                  onClick={confirmDelete}
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
