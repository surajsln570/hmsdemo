"use client"

import { CheckCircle2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { mockPrescriptions, Prescription } from "@/lib/mock-data/pharmacist-dashboard"
import { useState } from "react"

interface PrescriptionsTableProps {
  readOnly?: boolean
}

export function PrescriptionsTable({ readOnly = false }: PrescriptionsTableProps) {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(mockPrescriptions)

  function markDispensed(id: string) {
    setPrescriptions((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "dispensed" } : p))
    )
  }

  return (
    <Card>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient</TableHead>
              <TableHead>Doctor</TableHead>
              <TableHead>Medicines</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              {!readOnly && <TableHead></TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {prescriptions.map((rx) => (
              <TableRow key={rx.id}>
                <TableCell>{rx.patientName}</TableCell>
                <TableCell>{rx.doctor}</TableCell>
                <TableCell>{rx.medicines.join(", ")}</TableCell>
                <TableCell>{rx.date}</TableCell>
                <TableCell>
                  <Badge variant={rx.status === "dispensed" ? "secondary" : "default"} className="capitalize">
                    {rx.status}
                  </Badge>
                </TableCell>
                {!readOnly && (
                  <TableCell>
                    {rx.status === "pending" && (
                      <Button variant="ghost" size="sm" onClick={() => markDispensed(rx.id)}>
                        <CheckCircle2 className="mr-1 h-3.5 w-3.5" />
                        Mark Dispensed
                      </Button>
                    )}
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
