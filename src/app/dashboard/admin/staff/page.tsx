import { StaffTable } from "@/components/admin/staff/staff-table"

export default function AdminStaffPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Staff Directory</h1>
        <p className="text-sm text-muted-foreground">
          Manage hospital staff records and duty status
        </p>
      </div>
      <StaffTable />
    </div>
  )
}
