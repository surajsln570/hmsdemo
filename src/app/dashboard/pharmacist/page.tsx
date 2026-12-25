import { FileText, PackageX, CheckCircle2, Clock3 } from "lucide-react"
import { StatCard } from "@/components/shared/stat-card"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { mockPrescriptions, mockInventory } from "@/lib/mock-data/pharmacist-dashboard"

export default function PharmacistDashboardPage() {
  const pending = mockPrescriptions.filter((p) => p.status === "pending")
  const dispensedToday = mockPrescriptions.filter(
    (p) => p.status === "dispensed" && p.date === "2026-12-24"
  ).length
  const lowStock = mockInventory.filter((i) => i.stock <= i.reorderLevel)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Pending Prescriptions" value={String(pending.length)} change="" trend="up" icon={FileText} />
        <StatCard label="Dispensed Today" value={String(dispensedToday)} change="" trend="up" icon={CheckCircle2} />
        <StatCard label="Low Stock Items" value={String(lowStock.length)} change="" trend="down" icon={PackageX} />
        <StatCard label="Current Shift" value="Morning" change="" trend="up" icon={Clock3} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Pending Prescriptions</CardTitle>
            <CardDescription>Awaiting dispensing</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pending.map((rx) => (
                  <TableRow key={rx.id}>
                    <TableCell>{rx.patientName}</TableCell>
                    <TableCell>{rx.doctor}</TableCell>
                    <TableCell>{rx.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Low Stock Alerts</CardTitle>
            <CardDescription>Items at or below reorder level</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Medicine</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lowStock.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>
                      {item.stock} {item.unit}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">Low Stock</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
