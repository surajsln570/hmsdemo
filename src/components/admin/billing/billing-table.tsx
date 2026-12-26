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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { getBillingColumns } from "@/components/admin/billing/billing-columns"
import { BillingForm, InvoiceFormValues } from "@/components/admin/billing/billing-form"
import { Invoice } from "@/lib/mock-data/billing"
import { useInvoices } from "@/hooks/use-invoices"
import { formatCurrency } from "@/lib/utils"

function deriveStatus(total: number, paid: number): Invoice["status"] {
  if (paid <= 0) return "unpaid"
  if (paid >= total) return "paid"
  return "partial"
}

interface BillingTableProps {
  readOnly?: boolean
}

export function BillingTable({ readOnly = false }: BillingTableProps) {
  const { invoices, setInvoices } = useInvoices()
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState("")
  const [formOpen, setFormOpen] = useState(false)
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null)
  const [viewingInvoice, setViewingInvoice] = useState<Invoice | null>(null)

  function handleAdd() {
    setEditingInvoice(null)
    setFormOpen(true)
  }

  function handleView(invoice: Invoice) {
    setViewingInvoice(invoice)
  }

  function handleEdit(invoice: Invoice) {
    setEditingInvoice(invoice)
    setFormOpen(true)
  }

  function handleDelete(invoice: Invoice) {
    setInvoices((prev) => prev.filter((i) => i.id !== invoice.id))
  }

  function handleSubmit(values: InvoiceFormValues) {
    const totalAmount = values.items.reduce((sum, item) => sum + item.amount, 0)
    const status = deriveStatus(totalAmount, values.paidAmount)

    if (editingInvoice) {
      setInvoices((prev) =>
        prev.map((i) =>
          i.id === editingInvoice.id
            ? { ...i, ...values, totalAmount, status }
            : i
        )
      )
    } else {
      const newInvoice: Invoice = {
        id: `inv_${Date.now()}`,
        invoiceId: `INV-${Math.floor(5000 + Math.random() * 4999)}`,
        totalAmount,
        status,
        ...values,
      }
      setInvoices((prev) => [newInvoice, ...prev])
    }
  }

  const columns = getBillingColumns({
    onView: handleView,
    onEdit: readOnly ? () => {} : handleEdit,
    onDelete: readOnly ? () => {} : handleDelete,
  }).filter((col) => !(readOnly && col.id === "actions"))

  const table = useReactTable({
    data: invoices,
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
                placeholder="Search invoices..."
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
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="partial">Partial</SelectItem>
                <SelectItem value="unpaid">Unpaid</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {!readOnly && (
            <Button onClick={handleAdd}>
              <Plus className="mr-2 h-4 w-4" />
              New Invoice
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
                  No invoices found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {!readOnly && (
          <BillingForm
            open={formOpen}
            onOpenChange={setFormOpen}
            invoice={editingInvoice}
            onSubmit={handleSubmit}
          />
        )}

        <Dialog open={!!viewingInvoice} onOpenChange={(open) => !open && setViewingInvoice(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Invoice {viewingInvoice?.invoiceId}</DialogTitle>
            </DialogHeader>
            {viewingInvoice && (
              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-muted-foreground">Patient</p>
                    <p className="font-medium">{viewingInvoice.patientName}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Department</p>
                    <p className="font-medium">{viewingInvoice.department}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Date</p>
                    <p className="font-medium">{viewingInvoice.date}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Payment Mode</p>
                    <p className="font-medium capitalize">{viewingInvoice.paymentMode}</p>
                  </div>
                </div>
                <div className="space-y-1 border-t pt-3">
                  {viewingInvoice.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span>{item.description}</span>
                      <span>
                        {formatCurrency(item.amount, { currency: "INR", locale: "en-IN", noDecimals: true })}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="space-y-1 border-t pt-3">
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span>
                      {formatCurrency(viewingInvoice.totalAmount, { currency: "INR", locale: "en-IN", noDecimals: true })}
                    </span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Paid</span>
                    <span>
                      {formatCurrency(viewingInvoice.paidAmount, { currency: "INR", locale: "en-IN", noDecimals: true })}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}
