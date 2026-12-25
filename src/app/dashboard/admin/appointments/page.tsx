import { AppointmentsTable } from "@/components/admin/appointments/appointments-table"

export default function AdminAppointmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Appointment Scheduling</h1>
        <p className="text-sm text-muted-foreground">
          View, schedule, and manage patient appointments
        </p>
      </div>
      <AppointmentsTable />
    </div>
  )
}
