"use client"

import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, Pencil, Trash2, Eye } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Invoice, InvoiceStatus } from "@/lib/mock-data/billing"
import { formatCurrency } from "@/lib/utils"

const statusVariant: Record<InvoiceStatus, "default" | "secondary" | "outline"> = {
  paid: "default",
  partial: "secondary",
  unpaid: "outline",
}

const statusLabel: Record<InvoiceStatus, string> = {
  paid: "Paid",
  partial: "Partial",
  unpaid: "Unpaid",
}

interface GetColumnsOptions {
  onView: (invoice: Invoice) => void
  onEdit: (invoice: Invoice) => void
  onDelete: (invoice: Invoice) => void
}

export function getBillingColumns({
  onView,
  onEdit,
  onDelete,
}: GetColumnsOptions): ColumnDef<Invoice>[] {
  return [
    {
      accessorKey: "invoiceId",
      header: "Invoice ID",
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
      accessorKey: "totalAmount",
      header: "Total",
      cell: ({ row }) =>
        formatCurrency(row.original.totalAmount, { currency: "INR", locale: "en-IN", noDecimals: true }),
    },
    {
      accessorKey: "paidAmount",
      header: "Paid",
      cell: ({ row }) =>
        formatCurrency(row.original.paidAmount, { currency: "INR", locale: "en-IN", noDecimals: true }),
    },
    {
      accessorKey: "date",
      header: "Date",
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
            <DropdownMenuItem onClick={() => onView(row.original)}>
              <Eye className="mr-2 h-4 w-4" />
              View
            </DropdownMenuItem>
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
