"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { usePatients } from "@/hooks/use-patients"

const statusVariant: Record<string, "default" | "secondary" | "outline"> = {
  admitted: "default",
  opd: "secondary",
  discharged: "outline",
}

export default function NursePatientsPage() {
  const { patients } = usePatients()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Patients</h1>
        <p className="text-sm text-muted-foreground">Patients currently under care</p>
      </div>
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Ward/Bed</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {patients
                .filter((p) => p.status === "admitted")
                .map((patient) => (
                  <TableRow key={patient.id}>
                    <TableCell>{patient.patientId}</TableCell>
                    <TableCell>{patient.name}</TableCell>
                    <TableCell>{patient.age}</TableCell>
                    <TableCell>{patient.department}</TableCell>
                    <TableCell>{patient.wardBed}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[patient.status]} className="capitalize">
                        {patient.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
