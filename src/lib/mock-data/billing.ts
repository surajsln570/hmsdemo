export type InvoiceStatus = "paid" | "partial" | "unpaid"
export type PaymentMode = "cash" | "card" | "upi" | "insurance"

export interface InvoiceItem {
  description: string
  amount: number
}

export interface Invoice {
  id: string
  invoiceId: string
  patientName: string
  department: string
  items: InvoiceItem[]
  totalAmount: number
  paidAmount: number
  status: InvoiceStatus
  date: string
  paymentMode: PaymentMode
}

export const mockInvoices: Invoice[] = [
  {
    id: "inv_001",
    invoiceId: "INV-5001",
    patientName: "Meera Joshi",
    department: "Gynecology",
    items: [
      { description: "Consultation Fee", amount: 800 },
      { description: "Room Charges (3 days)", amount: 4500 },
      { description: "Lab Tests", amount: 1200 },
    ],
    totalAmount: 6500,
    paidAmount: 6500,
    status: "paid",
    date: "2026-12-20",
    paymentMode: "upi",
  },
  {
    id: "inv_002",
    invoiceId: "INV-5002",
    patientName: "Ravi Kumar",
    department: "Cardiology",
    items: [
      { description: "Consultation Fee", amount: 1000 },
      { description: "ECG & Lab Tests", amount: 2200 },
    ],
    totalAmount: 3200,
    paidAmount: 1500,
    status: "partial",
    date: "2026-12-22",
    paymentMode: "cash",
  },
  {
    id: "inv_003",
    invoiceId: "INV-5003",
    patientName: "Sunita Devi",
    department: "General Medicine",
    items: [
      { description: "Room Charges (5 days)", amount: 7500 },
      { description: "Pharmacy", amount: 1800 },
      { description: "Lab Tests", amount: 950 },
    ],
    totalAmount: 10250,
    paidAmount: 10250,
    status: "paid",
    date: "2026-12-15",
    paymentMode: "insurance",
  },
  {
    id: "inv_004",
    invoiceId: "INV-5004",
    patientName: "Arjun Patel",
    department: "Pediatrics",
    items: [
      { description: "Consultation Fee", amount: 600 },
      { description: "Pharmacy", amount: 450 },
    ],
    totalAmount: 1050,
    paidAmount: 0,
    status: "unpaid",
    date: "2026-12-23",
    paymentMode: "card",
  },
  {
    id: "inv_005",
    invoiceId: "INV-5005",
    patientName: "Kavita Singh",
    department: "Orthopedics",
    items: [
      { description: "Consultation Fee", amount: 900 },
      { description: "X-Ray", amount: 1500 },
    ],
    totalAmount: 2400,
    paidAmount: 2400,
    status: "paid",
    date: "2026-12-24",
    paymentMode: "upi",
  },
]
