"use client"

import { PermissionGuard } from "@/components/dashboard/permission-guard"
import { BillingTable } from "@/components/admin/billing/billing-table"

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Billing / Invoice</h1>
        <p className="text-sm text-muted-foreground">Manage patient invoices and payments</p>
      </div>
      <PermissionGuard moduleId="billing">
        {(level) => <BillingTable readOnly={level === "view"} />}
      </PermissionGuard>
    </div>
  )
}

