export interface ReceptionistStat {
  id: string
  label: string
  value: string
  icon: "registrations" | "appointments" | "walkins" | "pending"
}

export const receptionistStats: ReceptionistStat[] = [
  { id: "today-registrations", label: "Today's Registrations", value: "14", icon: "registrations" },
  { id: "appointments-booked", label: "Appointments Booked", value: "22", icon: "appointments" },
  { id: "walk-ins", label: "Walk-ins", value: "6", icon: "walkins" },
  { id: "pending-checkins", label: "Pending Check-ins", value: "4", icon: "pending" },
]
