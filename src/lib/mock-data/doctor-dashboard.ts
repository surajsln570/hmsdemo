export interface DoctorStat {
  id: string
  label: string
  value: string
  icon: "appointments" | "patients" | "reports" | "pending"
}

export const doctorStats: DoctorStat[] = [
  { id: "today-appointments", label: "Today's Appointments", value: "12", icon: "appointments" },
  { id: "assigned-patients", label: "Assigned Patients", value: "34", icon: "patients" },
  { id: "pending-reports", label: "Pending Lab Reports", value: "5", icon: "reports" },
  { id: "follow-ups", label: "Follow-ups Due", value: "7", icon: "pending" },
]

export interface DoctorAppointment {
  id: string
  patientName: string
  time: string
  type: "new" | "follow-up"
  status: "scheduled" | "completed" | "cancelled"
}

export const doctorTodayAppointments: DoctorAppointment[] = [
  { id: "da_001", patientName: "Ravi Kumar", time: "09:30 AM", type: "follow-up", status: "completed" },
  { id: "da_002", patientName: "Kavita Singh", time: "10:15 AM", type: "new", status: "scheduled" },
  { id: "da_003", patientName: "Neha Agarwal", time: "11:00 AM", type: "follow-up", status: "scheduled" },
  { id: "da_004", patientName: "Sanjay Mehta", time: "12:30 PM", type: "new", status: "scheduled" },
  { id: "da_005", patientName: "Arjun Patel", time: "02:00 PM", type: "follow-up", status: "scheduled" },
]

export interface AssignedPatient {
  id: string
  name: string
  age: number
  department: string
  status: "admitted" | "opd" | "discharged"
  lastVisit: string
}

export const doctorAssignedPatients: AssignedPatient[] = [
  { id: "ap_001", name: "Meera Joshi", age: 29, department: "Gynecology", status: "admitted", lastVisit: "2026-12-24" },
  { id: "ap_002", name: "Pooja Nair", age: 24, department: "Gynecology", status: "admitted", lastVisit: "2026-12-24" },
  { id: "ap_003", name: "Ravi Kumar", age: 54, department: "Cardiology", status: "opd", lastVisit: "2026-12-22" },
  { id: "ap_004", name: "Kavita Singh", age: 37, department: "Orthopedics", status: "opd", lastVisit: "2026-12-20" },
  { id: "ap_005", name: "Sunita Devi", age: 61, department: "General Medicine", status: "discharged", lastVisit: "2026-12-15" },
]
export interface DoctorAppointmentFull {
  id: string
  patientName: string
  date: string
  time: string
  type: "new" | "follow-up"
  status: "scheduled" | "completed" | "cancelled"
}

export const doctorAppointmentsFull: DoctorAppointmentFull[] = [
  { id: "da_001", patientName: "Ravi Kumar", date: "2026-12-25", time: "09:30 AM", type: "follow-up", status: "completed" },
  { id: "da_002", patientName: "Kavita Singh", date: "2026-12-25", time: "10:15 AM", type: "new", status: "scheduled" },
  { id: "da_003", patientName: "Neha Agarwal", date: "2026-12-25", time: "11:00 AM", type: "follow-up", status: "scheduled" },
  { id: "da_004", patientName: "Sanjay Mehta", date: "2026-12-25", time: "12:30 PM", type: "new", status: "scheduled" },
  { id: "da_005", patientName: "Arjun Patel", date: "2026-12-25", time: "02:00 PM", type: "follow-up", status: "scheduled" },
  { id: "da_006", patientName: "Meena Rathi", date: "2026-12-23", time: "10:00 AM", type: "new", status: "completed" },
  { id: "da_007", patientName: "Harish Chandra", date: "2026-12-22", time: "11:30 AM", type: "follow-up", status: "cancelled" },
  { id: "da_008", patientName: "Deepak Yadav", date: "2026-12-20", time: "09:00 AM", type: "new", status: "completed" },
]
