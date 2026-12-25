export type PrescriptionStatus = "pending" | "dispensed"

export interface Prescription {
  id: string
  patientName: string
  doctor: string
  medicines: string[]
  date: string
  status: PrescriptionStatus
}

export const mockPrescriptions: Prescription[] = [
  { id: "rx_001", patientName: "Meera Joshi", doctor: "Dr. Ananya Sharma", medicines: ["Paracetamol 500mg", "Folic Acid"], date: "2026-12-25", status: "pending" },
  { id: "rx_002", patientName: "Ravi Kumar", doctor: "Dr. Vikram Rao", medicines: ["Atorvastatin 10mg", "Aspirin 75mg"], date: "2026-12-25", status: "pending" },
  { id: "rx_003", patientName: "Sunita Devi", doctor: "Dr. Alok Mishra", medicines: ["Metformin 500mg"], date: "2026-12-24", status: "dispensed" },
  { id: "rx_004", patientName: "Arjun Patel", doctor: "Dr. Shalini Gupta", medicines: ["Amoxicillin Syrup", "ORS Sachets"], date: "2026-12-25", status: "pending" },
  { id: "rx_005", patientName: "Kavita Singh", doctor: "Dr. Manoj Tiwari", medicines: ["Diclofenac Gel", "Calcium Tablets"], date: "2026-12-24", status: "dispensed" },
  { id: "rx_006", patientName: "Rohit Verma", doctor: "Dr. Neha Kapoor", medicines: ["Cetirizine 10mg"], date: "2026-12-23", status: "dispensed" },
]

export interface InventoryItem {
  id: string
  name: string
  category: string
  stock: number
  reorderLevel: number
  unit: string
}

export const mockInventory: InventoryItem[] = [
  { id: "med_001", name: "Paracetamol 500mg", category: "Analgesic", stock: 420, reorderLevel: 100, unit: "tablets" },
  { id: "med_002", name: "Amoxicillin 250mg", category: "Antibiotic", stock: 45, reorderLevel: 80, unit: "capsules" },
  { id: "med_003", name: "ORS Sachets", category: "Rehydration", stock: 18, reorderLevel: 50, unit: "sachets" },
  { id: "med_004", name: "Insulin (Rapid)", category: "Hormone", stock: 12, reorderLevel: 20, unit: "vials" },
  { id: "med_005", name: "Metformin 500mg", category: "Antidiabetic", stock: 310, reorderLevel: 100, unit: "tablets" },
  { id: "med_006", name: "Atorvastatin 10mg", category: "Statin", stock: 90, reorderLevel: 100, unit: "tablets" },
  { id: "med_007", name: "Diclofenac Gel", category: "Analgesic", stock: 60, reorderLevel: 30, unit: "tubes" },
  { id: "med_008", name: "Cetirizine 10mg", category: "Antihistamine", stock: 200, reorderLevel: 60, unit: "tablets" },
]
