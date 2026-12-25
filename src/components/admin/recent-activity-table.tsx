"use client"

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  recentActivity,
  RecentActivity,
  ActivityType,
} from "@/lib/mock-data/admin-dashboard"

const typeLabels: Record<ActivityType, string> = {
  admission: "Admission",
  discharge: "Discharge",
  appointment: "Appointment",
  "lab-report": "Lab Report",
}

const statusVariant: Record<
  RecentActivity["status"],
  "default" | "secondary" | "outline"
> = {
  completed: "default",
  "in-progress": "secondary",
  pending: "outline",
}

const columns: ColumnDef<RecentActivity>[] = [
  {
    accessorKey: "patientName",
    header: "Patient",
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => typeLabels[row.original.type],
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
    accessorKey: "time",
    header: "Time",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant={statusVariant[row.original.status]} className="capitalize">
        {row.original.status.replace("-", " ")}
      </Badge>
    ),
  },
]

export function RecentActivityTable() {
  const table = useReactTable({
    data: recentActivity,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest admissions, discharges and appointments</CardDescription>
      </CardHeader>
      <CardContent>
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
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
