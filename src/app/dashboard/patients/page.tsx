"use client"

import { PermissionGuard } from "@/components/dashboard/permission-guard"
import { PatientsTable } from "@/components/admin/patients/patients-table"

export default function PatientsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Patients</h1>
        <p className="text-sm text-muted-foreground">View and manage patient records</p>
      </div>
      <PermissionGuard moduleId="patients">
        {(level) => <PatientsTable readOnly={level === "view"} />}
      </PermissionGuard>
    </div>
  )
}

