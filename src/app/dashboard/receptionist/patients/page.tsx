import { PatientsTable } from "@/components/admin/patients/patients-table"

export default function ReceptionistPatientsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Patient Registration</h1>
        <p className="text-sm text-muted-foreground">
          Register new patients and manage records
        </p>
      </div>
      <PatientsTable />
    </div>
  )
}
