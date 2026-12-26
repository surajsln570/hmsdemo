"use client"

import { IndianRupee, Clock3, FileText } from "lucide-react"
import { StatCard } from "@/components/shared/stat-card"
import { useInvoices } from "@/hooks/use-invoices"
import { formatCurrency } from "@/lib/utils"

export default function BillingStaffDashboardPage() {
  const { invoices } = useInvoices()
  const today = "2026-12-25"
  const todaysInvoices = invoices.filter((i) => i.date === today)
  const todaysCollection = todaysInvoices.reduce((sum, i) => sum + i.paidAmount, 0)
  const pendingPayments = invoices.filter((i) => i.status !== "paid").length
  const totalInvoices = invoices.length

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Today's Collection"
          value={formatCurrency(todaysCollection, { currency: "INR", locale: "en-IN", noDecimals: true })}
          change=""
          trend="up"
          icon={IndianRupee}
        />
        <StatCard
          label="Pending Payments"
          value={String(pendingPayments)}
          change=""
          trend="down"
          icon={Clock3}
        />
        <StatCard
          label="Total Invoices"
          value={String(totalInvoices)}
          change=""
          trend="up"
          icon={FileText}
        />
      </div>
    </div>
  )
}
