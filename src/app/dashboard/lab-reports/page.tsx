"use client"

import { CheckCircle2, PlayCircle } from "lucide-react"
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
import { useLabTests } from "@/hooks/use-lab-tests"
import { PermissionGuard } from "@/components/dashboard/permission-guard"

const statusVariant: Record<string, "default" | "secondary" | "outline"> = {
  pending: "outline",
  "in-progress": "default",
  completed: "secondary",
}

function LabReportsContent({ readOnly }: { readOnly: boolean }) {
  const { labTests, setLabTests } = useLabTests()

  function startTest(id: string) {
    setLabTests((prev) => prev.map((t) => (t.id === id ? { ...t, status: "in-progress" } : t)))
  }

  function completeTest(id: string) {
    setLabTests((prev) => prev.map((t) => (t.id === id ? { ...t, status: "completed" } : t)))
  }

  return (
    <Card>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Test ID</TableHead>
              <TableHead>Patient</TableHead>
              <TableHead>Doctor</TableHead>
              <TableHead>Test</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              {!readOnly && <TableHead></TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {labTests.map((test) => (
              <TableRow key={test.id}>
                <TableCell>{test.testId}</TableCell>
                <TableCell>{test.patientName}</TableCell>
                <TableCell>{test.doctor}</TableCell>
                <TableCell>{test.testName}</TableCell>
                <TableCell>{test.date}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[test.status]} className="capitalize">
                    {test.status}
                  </Badge>
                </TableCell>
                {!readOnly && (
                  <TableCell>
                    {test.status === "pending" && (
                      <Button variant="ghost" size="sm" onClick={() => startTest(test.id)}>
                        <PlayCircle className="mr-1 h-3.5 w-3.5" />
                        Start
                      </Button>
                    )}
                    {test.status === "in-progress" && (
                      <Button variant="ghost" size="sm" onClick={() => completeTest(test.id)}>
                        <CheckCircle2 className="mr-1 h-3.5 w-3.5" />
                        Complete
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

export default function LabReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Lab Reports</h1>
        <p className="text-sm text-muted-foreground">Manage patient lab tests</p>
      </div>
      <PermissionGuard moduleId="lab-reports">
        {(level) => <LabReportsContent readOnly={level === "view"} />}
      </PermissionGuard>
    </div>
  )
}
