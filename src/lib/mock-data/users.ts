export type UserRole = "admin" | "doctor" | "nurse" | "pharmacist" | "receptionist" | "billing_staff" | "lab_technician"

export interface MockUser {
  id: string
  name: string
  email: string
  password: string
  role: UserRole
  avatarUrl?: string
}

export const mockUsers: MockUser[] = [
  {
    id: "usr_admin_01",
    name: "Rajeev Malhotra",
    email: "admin@citycare.com",
    password: "Admin@123",
    role: "admin",
  },
  {
    id: "usr_doctor_01",
    name: "Dr. Ananya Sharma",
    email: "doctor@citycare.com",
    password: "Doctor@123",
    role: "doctor",
  },
  {
    id: "usr_nurse_01",
    name: "Priya Verma",
    email: "nurse@citycare.com",
    password: "Nurse@123",
    role: "nurse",
  },
  {
    id: "usr_pharmacist_01",
    name: "Suresh Nair",
    email: "pharmacist@citycare.com",
    password: "Pharma@123",
    role: "pharmacist",
  },
  {
    id: "usr_receptionist_01",
    name: "Anjali Mehta",
    email: "reception@citycare.com",
    password: "Reception@123",
    role: "receptionist",
  },
  {
    id: "usr_billing_01",
    name: "Vikas Choudhary",
    email: "billing@citycare.com",
    password: "Billing@123",
    role: "billing_staff",
  },
  {
    id: "usr_labtech_01",
    name: "Deepa Iyer",
    email: "labtech@citycare.com",
    password: "LabTech@123",
    role: "lab_technician",
  },
]

export function findUserByCredentials(email: string, password: string): MockUser | undefined {
  return mockUsers.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  )
}
