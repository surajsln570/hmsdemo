export type LabTestStatus = "pending" | "in-progress" | "completed"

export interface LabTest {
  id: string
  testId: string
  patientName: string
  doctor: string
  testName: string
  date: string
  status: LabTestStatus
}

export const mockLabTests: LabTest[] = [
  { id: "lt_001", testId: "LT-3001", patientName: "Arjun Patel", doctor: "Dr. Shalini Gupta", testName: "Complete Blood Count", date: "2026-12-25", status: "pending" },
  { id: "lt_002", testId: "LT-3002", patientName: "Ravi Kumar", doctor: "Dr. Vikram Rao", testName: "Lipid Profile", date: "2026-12-25", status: "in-progress" },
  { id: "lt_003", testId: "LT-3003", patientName: "Meera Joshi", doctor: "Dr. Ananya Sharma", testName: "Urine Routine", date: "2026-12-24", status: "completed" },
  { id: "lt_004", testId: "LT-3004", patientName: "Sunita Devi", doctor: "Dr. Alok Mishra", testName: "Blood Sugar (Fasting)", date: "2026-12-25", status: "pending" },
  { id: "lt_005", testId: "LT-3005", patientName: "Kavita Singh", doctor: "Dr. Manoj Tiwari", testName: "X-Ray Knee", date: "2026-12-24", status: "completed" },
  { id: "lt_006", testId: "LT-3006", patientName: "Rohit Verma", doctor: "Dr. Neha Kapoor", testName: "ENT Swab Culture", date: "2026-12-23", status: "completed" },
]
