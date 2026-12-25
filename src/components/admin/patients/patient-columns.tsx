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
import { Patient, PatientStatus } from "@/lib/mock-data/patients"

const statusVariant: Record<PatientStatus, "default" | "secondary" | "outline"> = {
  admitted: "default",
  opd: "secondary",
  discharged: "outline",
}

const statusLabel: Record<PatientStatus, string> = {
  admitted: "Admitted",
  opd: "OPD",
  discharged: "Discharged",
}

interface GetColumnsOptions {
  onEdit: (patient: Patient) => void
  onDelete: (patient: Patient) => void
}

export function getPatientColumns({
  onEdit,
  onDelete,
}: GetColumnsOptions): ColumnDef<Patient>[] {
  return [
    {
      accessorKey: "patientId",
      header: "Patient ID",
    },
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "age",
      header: "Age",
    },
    {
      accessorKey: "gender",
      header: "Gender",
      cell: ({ row }) => (
        <span className="capitalize">{row.original.gender}</span>
      ),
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
      accessorKey: "admissionDate",
      header: "Admission Date",
    },
    {
      accessorKey: "wardBed",
      header: "Ward/Bed",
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
