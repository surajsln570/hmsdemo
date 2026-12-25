export interface AdminStat {
  id: string
  label: string
  value: string
  change: string
  trend: "up" | "down"
  icon: "patients" | "appointments" | "bed" | "revenue" | "staff" | "lab"
}

export const adminStats: AdminStat[] = [
  {
    id: "total-patients",
    label: "Total Patients",
    value: "3,248",
    change: "+4.2%",
    trend: "up",
    icon: "patients",
  },
  {
    id: "today-appointments",
    label: "Today's Appointments",
    value: "86",
    change: "+12",
    trend: "up",
    icon: "appointments",
  },
  {
    id: "bed-occupancy",
    label: "Bed Occupancy",
    value: "78%",
    change: "+3.1%",
    trend: "up",
    icon: "bed",
  },
  {
    id: "revenue-mtd",
    label: "Revenue (MTD)",
    value: "Rs. 18,42,500",
    change: "+8.7%",
    trend: "up",
    icon: "revenue",
  },
  {
    id: "staff-on-duty",
    label: "Staff on Duty",
    value: "142",
    change: "-2",
    trend: "down",
    icon: "staff",
  },
  {
    id: "pending-lab-reports",
    label: "Pending Lab Reports",
    value: "27",
    change: "-6",
    trend: "down",
    icon: "lab",
  },
]

export interface AdmissionTrendPoint {
  day: string
  admissions: number
  discharges: number
}

export const admissionsTrend: AdmissionTrendPoint[] = [
  { day: "Mon", admissions: 32, discharges: 24 },
  { day: "Tue", admissions: 28, discharges: 30 },
  { day: "Wed", admissions: 41, discharges: 27 },
  { day: "Thu", admissions: 35, discharges: 33 },
  { day: "Fri", admissions: 48, discharges: 29 },
  { day: "Sat", admissions: 39, discharges: 36 },
  { day: "Sun", admissions: 25, discharges: 31 },
]

export interface DepartmentDistribution {
  department: string
  patients: number
}

export const departmentDistribution: DepartmentDistribution[] = [
  { department: "General Medicine", patients: 420 },
  { department: "Gynecology", patients: 310 },
  { department: "Orthopedics", patients: 265 },
  { department: "Pediatrics", patients: 198 },
  { department: "Cardiology", patients: 176 },
  { department: "ENT", patients: 112 },
]

export type ActivityType = "admission" | "discharge" | "appointment" | "lab-report"

export interface RecentActivity {
  id: string
  patientName: string
  type: ActivityType
  department: string
  doctor: string
  time: string
  status: "completed" | "pending" | "in-progress"
}

export const recentActivity: RecentActivity[] = [
  {
    id: "act-001",
    patientName: "Meera Joshi",
    type: "admission",
    department: "Gynecology",
    doctor: "Dr. Ananya Sharma",
    time: "09:42 AM",
    status: "completed",
  },
  {
    id: "act-002",
    patientName: "Ravi Kumar",
    type: "appointment",
    department: "Cardiology",
    doctor: "Dr. Vikram Rao",
    time: "10:05 AM",
    status: "in-progress",
  },
  {
    id: "act-003",
    patientName: "Sunita Devi",
    type: "discharge",
    department: "General Medicine",
    doctor: "Dr. Alok Mishra",
    time: "10:30 AM",
    status: "completed",
  },
  {
    id: "act-004",
    patientName: "Arjun Patel",
    type: "lab-report",
    department: "Pathology",
    doctor: "Dr. Neha Kapoor",
    time: "11:15 AM",
    status: "pending",
  },
  {
    id: "act-005",
    patientName: "Kavita Singh",
    type: "appointment",
    department: "Orthopedics",
    doctor: "Dr. Manoj Tiwari",
    time: "11:40 AM",
    status: "pending",
  },
  {
    id: "act-006",
    patientName: "Rohit Verma",
    type: "admission",
    department: "Pediatrics",
    doctor: "Dr. Shalini Gupta",
    time: "12:05 PM",
    status: "completed",
  },
]
