import { PatientsTable } from "@/components/admin/patients/patients-table"

export default function AdminPatientsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Patient Management</h1>
        <p className="text-sm text-muted-foreground">
          View, add, and manage patient records
        </p>
      </div>
      <PatientsTable />
    </div>
  )
}
