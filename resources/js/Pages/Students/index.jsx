import { useState, useEffect } from 'react'
import { Link, router } from '@inertiajs/react'
import { MoreHorizontal, Eye, Pencil, Trash2 } from 'lucide-react'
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

export default function Students({ students, flash }) {
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState(null)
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

  const getScoreColor = (score) => {
    if (score >= 90) return "bg-green-100 text-green-700 border-green-200"
    if (score >= 80) return "bg-blue-100 text-blue-700 border-blue-200"
    if (score >= 70) return "bg-yellow-100 text-yellow-700 border-yellow-200"
    return "bg-red-100 text-red-700 border-red-200"
  }

  const handleDelete = (student) => {
    setSelectedStudent(student)
    setShowDeleteModal(true)
  }

  const confirmDelete = () => {
    if (selectedStudent) {
      router.delete(route('students.destroy', selectedStudent.id), {
        onSuccess: () => {
          setShowDeleteModal(false)
          setSelectedStudent(null)
        }
      })
    }
  }

  // Responsive columns - hide some on mobile
  const columns = [
    {
      accessorKey: "photo",
      header: "Photo",
      cell: ({ row }) => (
        <img
          src={row.original.photo || `https://ui-avatars.com/api/?name=${row.original.name}&background=random`}
          alt={row.original.name}
          className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover border-2 border-gray-200"
        />
      ),
    },
    {
      accessorKey: "name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Name" />
      ),
      cell: ({ row }) => (
        <div className="font-medium truncate max-w-[100px] md:max-w-none">
          {row.getValue("name")}
        </div>
      ),
    },
    {
      accessorKey: "email",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Email" />
      ),
      // Hide on mobile
      meta: { hideOnMobile: true },
    },
    {
      accessorKey: "gender",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Gender" />
      ),
      cell: ({ row }) => {
        const gender = row.getValue("gender")
        return (
          <Badge variant={gender === 'Male' ? 'default' : 'secondary'} className="text-xs">
            {gender}
          </Badge>
        )
      },
    },
    {
      accessorKey: "nis",
      header: "NIS",
      // Hide on mobile
      meta: { hideOnMobile: true },
    },
    {
      accessorKey: "class",
      header: "Class",
      cell: ({ row }) => (
        <span className="text-xs md:text-sm">{row.getValue("class") || '-'}</span>
      ),
      // Hide on mobile
      meta: { hideOnMobile: true },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status")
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
      accessorKey: "score",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Score" />
      ),
      cell: ({ row }) => {
        const score = row.getValue("score")
        return (
          <Badge className={`${getScoreColor(score)} text-xs px-2 py-0.5`}>
            {score || '-'}
          </Badge>
        )
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const student = row.original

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
                onClick={() => router.get(route('students.show', student.id))}
                className="text-xs md:text-sm"
              >
                <Eye className="mr-2 h-3 w-3 md:h-4 md:w-4" />
                Details
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => router.get(route('students.edit', student.id))}
                className="text-xs md:text-sm"
              >
                <Pencil className="mr-2 h-3 w-3 md:h-4 md:w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => handleDelete(student)}
                className="text-red-600 text-xs md:text-sm"
              >
                <Trash2 className="mr-2 h-3 w-3 md:h-4 md:w-4" />
                Delete
              </DropdownMenuItem>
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
            <h1 className="text-xl md:text-3xl font-bold text-gray-800">Students Management</h1>
            <p className="text-xs md:text-base text-gray-600 mt-1 md:mt-2">
              View and manage all students data
            </p>
          </div>
          <Link
            href={route('students.create')}
            className="px-3 py-2 md:px-4 md:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 flex items-center justify-center text-sm md:text-base w-full sm:w-auto"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Add Student
          </Link>
        </div>

        {/* Data Table - Responsive */}
        <div className="bg-white rounded-xl shadow-md p-3 md:p-6 overflow-x-auto">
          <DataTable columns={responsiveColumns} data={students} />
        </div>

        {/* Mobile Info */}
        {isMobile && (
          <div className="mt-3 text-xs text-gray-500 text-center">
            Total {students.length} students • Swipe to see more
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
                Delete Student
              </h3>
              <p className="mt-2 text-xs md:text-sm text-gray-500 text-center">
                Are you sure you want to delete <span className="font-semibold">{selectedStudent?.name}</span>?
              </p>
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
