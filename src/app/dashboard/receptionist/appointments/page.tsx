import { AppointmentsTable } from "@/components/admin/appointments/appointments-table"

export default function ReceptionistAppointmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Appointments</h1>
        <p className="text-sm text-muted-foreground">
          Book and manage patient appointments
        </p>
      </div>
      <AppointmentsTable />
    </div>
  )
}
