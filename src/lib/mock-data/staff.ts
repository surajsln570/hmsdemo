export type StaffRole = "doctor" | "nurse" | "pharmacist" | "admin" | "technician"
export type StaffShift = "morning" | "evening" | "night"
export type StaffStatus = "on-duty" | "off-duty" | "on-leave"

export interface Staff {
  id: string
  staffId: string
  name: string
  role: StaffRole
  department: string
  phone: string
  email: string
  shift: StaffShift
  status: StaffStatus
  joiningDate: string
}

export const mockStaff: Staff[] = [
  {
    id: "stf_001",
    staffId: "ST-1001",
    name: "Dr. Ananya Sharma",
    role: "doctor",
    department: "Gynecology",
    phone: "+91 98765 11001",
    email: "ananya.sharma@citycare.com",
    shift: "morning",
    status: "on-duty",
    joiningDate: "2022-03-14",
  },
  {
    id: "stf_002",
    staffId: "ST-1002",
    name: "Dr. Vikram Rao",
    role: "doctor",
    department: "Cardiology",
    phone: "+91 98765 11002",
    email: "vikram.rao@citycare.com",
    shift: "evening",
    status: "on-duty",
    joiningDate: "2021-07-02",
  },
  {
    id: "stf_003",
    staffId: "ST-1003",
    name: "Priya Verma",
    role: "nurse",
    department: "Gynecology",
    phone: "+91 98765 11003",
    email: "priya.verma@citycare.com",
    shift: "morning",
    status: "on-duty",
    joiningDate: "2023-01-20",
  },
  {
    id: "stf_004",
    staffId: "ST-1004",
    name: "Suresh Nair",
    role: "pharmacist",
    department: "Pharmacy",
    phone: "+91 98765 11004",
    email: "suresh.nair@citycare.com",
    shift: "morning",
    status: "on-duty",
    joiningDate: "2020-11-10",
  },
  {
    id: "stf_005",
    staffId: "ST-1005",
    name: "Rajeev Malhotra",
    role: "admin",
    department: "Administration",
    phone: "+91 98765 11005",
    email: "admin@citycare.com",
    shift: "morning",
    status: "on-duty",
    joiningDate: "2019-06-01",
  },
  {
    id: "stf_006",
    staffId: "ST-1006",
    name: "Neelam Joshi",
    role: "nurse",
    department: "Pediatrics",
    phone: "+91 98765 11006",
    email: "neelam.joshi@citycare.com",
    shift: "night",
    status: "off-duty",
    joiningDate: "2022-09-18",
  },
  {
    id: "stf_007",
    staffId: "ST-1007",
    name: "Sanjay Bhatt",
    role: "technician",
    department: "Radiology",
    phone: "+91 98765 11007",
    email: "sanjay.bhatt@citycare.com",
    shift: "evening",
    status: "on-leave",
    joiningDate: "2021-02-25",
  },
  {
    id: "stf_008",
    staffId: "ST-1008",
    name: "Dr. Alok Mishra",
    role: "doctor",
    department: "General Medicine",
    phone: "+91 98765 11008",
    email: "alok.mishra@citycare.com",
    shift: "morning",
    status: "on-duty",
    joiningDate: "2020-04-07",
  },
]
