"use client"

import { PermissionGuard } from "@/components/dashboard/permission-guard"
import { StaffTable } from "@/components/admin/staff/staff-table"

export default function StaffPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Staff Directory</h1>
        <p className="text-sm text-muted-foreground">Manage hospital staff records</p>
      </div>
      <PermissionGuard moduleId="staff">
        {(level) => <StaffTable readOnly={level === "view"} />}
      </PermissionGuard>
    </div>
  )
}

