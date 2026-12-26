import { mockInvoices } from "@/lib/mock-data/billing"

export function getBillingStaffStats() {
  const today = "2026-12-25"
  const todaysInvoices = mockInvoices.filter((i) => i.date === today)
  const todaysCollection = todaysInvoices.reduce((sum, i) => sum + i.paidAmount, 0)
  const pendingPayments = mockInvoices.filter((i) => i.status !== "paid").length
  const totalInvoices = mockInvoices.length

  return { todaysCollection, pendingPayments, totalInvoices, todaysInvoiceCount: todaysInvoices.length }
}
