export interface NurseStat {
  id: string
  label: string
  value: string
  icon: "patients" | "tasks" | "bed" | "shift"
}

export const nurseStats: NurseStat[] = [
  { id: "assigned-patients", label: "Assigned Patients", value: "18", icon: "patients" },
  { id: "pending-tasks", label: "Pending Tasks", value: "9", icon: "tasks" },
  { id: "ward-occupancy", label: "Ward Occupancy", value: "82%", icon: "bed" },
  { id: "current-shift", label: "Current Shift", value: "Morning", icon: "shift" },
]

export interface NurseTask {
  id: string
  patientName: string
  task: string
  time: string
  status: "pending" | "completed"
}

export const nurseTasks: NurseTask[] = [
  { id: "nt_001", patientName: "Meera Joshi", task: "Vitals check", time: "09:00 AM", status: "completed" },
  { id: "nt_002", patientName: "Pooja Nair", task: "Medication round", time: "10:00 AM", status: "pending" },
  { id: "nt_003", patientName: "Rohit Verma", task: "IV fluid change", time: "10:30 AM", status: "pending" },
  { id: "nt_004", patientName: "Arjun Patel", task: "Vitals check", time: "11:00 AM", status: "pending" },
  { id: "nt_005", patientName: "Sunita Devi", task: "Wound dressing", time: "11:30 AM", status: "completed" },
  { id: "nt_006", patientName: "Kiran Bedi", task: "Medication round", time: "12:00 PM", status: "pending" },
]
