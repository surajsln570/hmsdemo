export type PatientStatus = "admitted" | "opd" | "discharged"
export type Gender = "male" | "female" | "other"

export interface Patient {
  id: string
  patientId: string
  name: string
  age: number
  gender: Gender
  department: string
  doctor: string
  admissionDate: string
  status: PatientStatus
  phone: string
  wardBed: string
}

export const departments = [
  "General Medicine",
  "Gynecology",
  "Orthopedics",
  "Pediatrics",
  "Cardiology",
  "ENT",
]

export const doctors = [
  "Dr. Ananya Sharma",
  "Dr. Vikram Rao",
  "Dr. Alok Mishra",
  "Dr. Neha Kapoor",
  "Dr. Manoj Tiwari",
  "Dr. Shalini Gupta",
]

export const mockPatients: Patient[] = [
  {
    id: "pat_001",
    patientId: "CC-20261",
    name: "Meera Joshi",
    age: 29,
    gender: "female",
    department: "Gynecology",
    doctor: "Dr. Ananya Sharma",
    admissionDate: "2026-12-18",
    status: "admitted",
    phone: "+91 98765 43210",
    wardBed: "W3 - B12",
  },
  {
    id: "pat_002",
    patientId: "CC-20262",
    name: "Ravi Kumar",
    age: 54,
    gender: "male",
    department: "Cardiology",
    doctor: "Dr. Vikram Rao",
    admissionDate: "2026-12-20",
    status: "opd",
    phone: "+91 91234 56780",
    wardBed: "-",
  },
  {
    id: "pat_003",
    patientId: "CC-20263",
    name: "Sunita Devi",
    age: 61,
    gender: "female",
    department: "General Medicine",
    doctor: "Dr. Alok Mishra",
    admissionDate: "2026-12-15",
    status: "discharged",
    phone: "+91 99887 66554",
    wardBed: "-",
  },
  {
    id: "pat_004",
    patientId: "CC-20264",
    name: "Arjun Patel",
    age: 8,
    gender: "male",
    department: "Pediatrics",
    doctor: "Dr. Shalini Gupta",
    admissionDate: "2026-12-22",
    status: "admitted",
    phone: "+91 90909 12345",
    wardBed: "W1 - B04",
  },
  {
    id: "pat_005",
    patientId: "CC-20265",
    name: "Kavita Singh",
    age: 37,
    gender: "female",
    department: "Orthopedics",
    doctor: "Dr. Manoj Tiwari",
    admissionDate: "2026-12-23",
    status: "opd",
    phone: "+91 93456 78901",
    wardBed: "-",
  },
  {
    id: "pat_006",
    patientId: "CC-20266",
    name: "Rohit Verma",
    age: 45,
    gender: "male",
    department: "ENT",
    doctor: "Dr. Neha Kapoor",
    admissionDate: "2026-12-10",
    status: "discharged",
    phone: "+91 97654 32109",
    wardBed: "-",
  },
  {
    id: "pat_007",
    patientId: "CC-20267",
    name: "Pooja Nair",
    age: 24,
    gender: "female",
    department: "Gynecology",
    doctor: "Dr. Ananya Sharma",
    admissionDate: "2026-12-24",
    status: "admitted",
    phone: "+91 98123 45670",
    wardBed: "W3 - B07",
  },
]
