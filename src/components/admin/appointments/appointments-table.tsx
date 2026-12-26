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
import { getAppointmentColumns } from "@/components/admin/appointments/appointment-columns"
import {
  AppointmentForm,
  AppointmentFormValues,
} from "@/components/admin/appointments/appointment-form"
import { Appointment } from "@/lib/mock-data/appointments"
import { useAppointments } from "@/hooks/use-appointments"

interface AppointmentsTableProps {
  readOnly?: boolean
}

export function AppointmentsTable({ readOnly = false }: AppointmentsTableProps) {
  const { appointments, setAppointments } = useAppointments()
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState("")
  const [formOpen, setFormOpen] = useState(false)
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null)

  function handleAdd() {
    setEditingAppointment(null)
    setFormOpen(true)
  }

  function handleEdit(appointment: Appointment) {
    setEditingAppointment(appointment)
    setFormOpen(true)
  }

  function handleDelete(appointment: Appointment) {
    setAppointments((prev) => prev.filter((a) => a.id !== appointment.id))
  }

  function handleSubmit(values: AppointmentFormValues) {
    if (editingAppointment) {
      setAppointments((prev) =>
        prev.map((a) =>
          a.id === editingAppointment.id ? { ...a, ...values } : a
        )
      )
    } else {
      const newAppointment: Appointment = {
        id: `apt_${Date.now()}`,
        appointmentId: `AP-${Math.floor(10000 + Math.random() * 89999)}`,
        ...values,
      }
      setAppointments((prev) => [newAppointment, ...prev])
    }
  }

  const columns = getAppointmentColumns({
    onEdit: readOnly ? () => {} : handleEdit,
    onDelete: readOnly ? () => {} : handleDelete,
  }).filter((col) => !(readOnly && col.id === "actions"))

  const table = useReactTable({
    data: appointments,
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
                placeholder="Search appointments..."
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
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {!readOnly && (
            <Button onClick={handleAdd}>
              <Plus className="mr-2 h-4 w-4" />
              Add Appointment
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
                  No appointments found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {!readOnly && (
          <AppointmentForm
            open={formOpen}
            onOpenChange={setFormOpen}
            appointment={editingAppointment}
            onSubmit={handleSubmit}
          />
        )}
      </CardContent>
    </Card>
  )
}
