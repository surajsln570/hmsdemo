"use client"

import { PermissionGuard } from "@/components/dashboard/permission-guard"
import { AppointmentsTable } from "@/components/admin/appointments/appointments-table"

export default function AppointmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Appointments</h1>
        <p className="text-sm text-muted-foreground">Book and manage patient appointments</p>
      </div>
      <PermissionGuard moduleId="appointments">
        {(level) => <AppointmentsTable readOnly={level === "view"} />}
      </PermissionGuard>
    </div>
  )
}

