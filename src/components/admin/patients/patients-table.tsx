"use client"

import { useState } from "react"
import {
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { Plus, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent } from "@/components/ui/card"
import { getPatientColumns } from "@/components/admin/patients/patient-columns"
import {
  PatientForm,
  PatientFormValues,
} from "@/components/admin/patients/patient-form"
import { Patient } from "@/lib/mock-data/patients"
import { usePatients } from "@/hooks/use-patients"

interface PatientsTableProps {
  readOnly?: boolean
}

export function PatientsTable({ readOnly = false }: PatientsTableProps) {
  const { patients, setPatients } = usePatients()
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState("")
  const [formOpen, setFormOpen] = useState(false)
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null)

  function handleAdd() {
    setEditingPatient(null)
    setFormOpen(true)
  }

  function handleEdit(patient: Patient) {
    setEditingPatient(patient)
    setFormOpen(true)
  }

  function handleDelete(patient: Patient) {
    setPatients((prev) => prev.filter((p) => p.id !== patient.id))
  }

  function handleSubmit(values: PatientFormValues) {
    if (editingPatient) {
      setPatients((prev) =>
        prev.map((p) =>
          p.id === editingPatient.id ? { ...p, ...values } : p
        )
      )
    } else {
      const newPatient: Patient = {
        id: `pat_${Date.now()}`,
        patientId: `CC-${Math.floor(20000 + Math.random() * 9999)}`,
        ...values,
      }
      setPatients((prev) => [newPatient, ...prev])
    }
  }

  const columns = getPatientColumns({
    onEdit: readOnly ? () => {} : handleEdit,
    onDelete: readOnly ? () => {} : handleDelete,
  }).filter((col) => !(readOnly && col.id === "actions"))

  const table = useReactTable({
    data: patients,
    columns,
    state: { columnFilters, globalFilter },
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  })

  const statusFilterValue =
    (table.getColumn("status")?.getFilterValue() as string) ?? "all"

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 items-center gap-2">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patients..."
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select
              value={statusFilterValue}
              onValueChange={(value) =>
                table
                  .getColumn("status")
                  ?.setFilterValue(value === "all" ? undefined : value)
              }
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="admitted">Admitted</SelectItem>
                <SelectItem value="opd">OPD</SelectItem>
                <SelectItem value="discharged">Discharged</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {!readOnly && (
            <Button onClick={handleAdd}>
              <Plus className="mr-2 h-4 w-4" />
              Add Patient
            </Button>
          )}
        </div>

        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No patients found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {!readOnly && (
          <PatientForm
            open={formOpen}
            onOpenChange={setFormOpen}
            patient={editingPatient}
            onSubmit={handleSubmit}
          />
        )}
      </CardContent>
    </Card>
  )
}
