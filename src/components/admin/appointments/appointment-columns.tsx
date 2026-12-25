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
import { Appointment, AppointmentStatus, AppointmentType } from "@/lib/mock-data/appointments"

const statusVariant: Record<AppointmentStatus, "default" | "secondary" | "outline"> = {
  scheduled: "default",
  completed: "secondary",
  cancelled: "outline",
}

const statusLabel: Record<AppointmentStatus, string> = {
  scheduled: "Scheduled",
  completed: "Completed",
  cancelled: "Cancelled",
}

const typeLabel: Record<AppointmentType, string> = {
  new: "New",
  "follow-up": "Follow-up",
}

interface GetColumnsOptions {
  onEdit: (appointment: Appointment) => void
  onDelete: (appointment: Appointment) => void
}

export function getAppointmentColumns({
  onEdit,
  onDelete,
}: GetColumnsOptions): ColumnDef<Appointment>[] {
  return [
    {
      accessorKey: "appointmentId",
      header: "Appt ID",
    },
    {
      accessorKey: "patientName",
      header: "Patient",
    },
    {
      accessorKey: "department",
      header: "Department",
    },
    {
      accessorKey: "doctor",
      header: "Doctor",
    },
    {
      accessorKey: "date",
      header: "Date",
    },
    {
      accessorKey: "time",
      header: "Time",
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => typeLabel[row.original.type],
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
