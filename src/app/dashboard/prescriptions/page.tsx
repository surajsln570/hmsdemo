"use client"

import { PermissionGuard } from "@/components/dashboard/permission-guard"
import { PrescriptionsTable } from "@/components/shared/prescriptions-table"

export default function PrescriptionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Prescriptions</h1>
        <p className="text-sm text-muted-foreground">Manage patient prescriptions</p>
      </div>
      <PermissionGuard moduleId="prescriptions">
        {(level) => <PrescriptionsTable readOnly={level === "view"} />}
      </PermissionGuard>
    </div>
  )
}

