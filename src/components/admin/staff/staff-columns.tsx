"use client"

import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Staff, StaffRole, StaffStatus, StaffShift } from "@/lib/mock-data/staff"

const roleLabel: Record<StaffRole, string> = {
  doctor: "Doctor",
  nurse: "Nurse",
  pharmacist: "Pharmacist",
  admin: "Admin",
  technician: "Technician",
}

const shiftLabel: Record<StaffShift, string> = {
  morning: "Morning",
  evening: "Evening",
  night: "Night",
}

const statusVariant: Record<StaffStatus, "default" | "secondary" | "outline"> = {
  "on-duty": "default",
  "off-duty": "secondary",
  "on-leave": "outline",
}

const statusLabel: Record<StaffStatus, string> = {
  "on-duty": "On Duty",
  "off-duty": "Off Duty",
  "on-leave": "On Leave",
}

interface GetColumnsOptions {
  onEdit: (staff: Staff) => void
  onDelete: (staff: Staff) => void
}

export function getStaffColumns({
  onEdit,
  onDelete,
}: GetColumnsOptions): ColumnDef<Staff>[] {
  return [
    {
      accessorKey: "staffId",
      header: "Staff ID",
    },
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "role",
      header: "Role",
      cell: ({ row }) => roleLabel[row.original.role],
    },
    {
      accessorKey: "department",
      header: "Department",
    },
    {
      accessorKey: "phone",
      header: "Phone",
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      accessorKey: "shift",
      header: "Shift",
      cell: ({ row }) => shiftLabel[row.original.shift],
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <Badge variant={statusVariant[row.original.status]}>
          {statusLabel[row.original.status]}
        </Badge>
      ),
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(row.original)}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete(row.original)}
              variant="destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]
}
