export type AppointmentStatus = "scheduled" | "completed" | "cancelled"
export type AppointmentType = "new" | "follow-up"

export interface Appointment {
  id: string
  appointmentId: string
  patientName: string
  department: string
  doctor: string
  date: string
  time: string
  type: AppointmentType
  status: AppointmentStatus
  phone: string
}

import { departments, doctors } from "@/lib/mock-data/patients"

export { departments, doctors }

export const mockAppointments: Appointment[] = [
  {
    id: "apt_001",
    appointmentId: "AP-10231",
    patientName: "Ravi Kumar",
    department: "Cardiology",
    doctor: "Dr. Vikram Rao",
    date: "2026-12-24",
    time: "10:00 AM",
    type: "follow-up",
    status: "scheduled",
    phone: "+91 91234 56780",
  },
  {
    id: "apt_002",
    appointmentId: "AP-10232",
    patientName: "Kavita Singh",
    department: "Orthopedics",
    doctor: "Dr. Manoj Tiwari",
    date: "2026-12-24",
    time: "11:30 AM",
    type: "new",
    status: "scheduled",
    phone: "+91 93456 78901",
  },
  {
    id: "apt_003",
    appointmentId: "AP-10233",
    patientName: "Neha Agarwal",
    department: "Gynecology",
    doctor: "Dr. Ananya Sharma",
    date: "2026-12-23",
    time: "09:15 AM",
    type: "follow-up",
    status: "completed",
    phone: "+91 98765 11223",
  },
  {
    id: "apt_004",
    appointmentId: "AP-10234",
    patientName: "Sanjay Mehta",
    department: "ENT",
    doctor: "Dr. Neha Kapoor",
    date: "2026-12-23",
    time: "02:00 PM",
    type: "new",
    status: "cancelled",
    phone: "+91 90000 45678",
  },
  {
    id: "apt_005",
    appointmentId: "AP-10235",
    patientName: "Arjun Patel",
    department: "Pediatrics",
    doctor: "Dr. Shalini Gupta",
    date: "2026-12-25",
    time: "04:30 PM",
    type: "follow-up",
    status: "scheduled",
    phone: "+91 90909 12345",
  },
  {
    id: "apt_006",
    appointmentId: "AP-10236",
    patientName: "Meena Rathi",
    department: "General Medicine",
    doctor: "Dr. Alok Mishra",
    date: "2026-12-22",
    time: "12:00 PM",
    type: "new",
    status: "completed",
    phone: "+91 97123 65478",
  },
]
