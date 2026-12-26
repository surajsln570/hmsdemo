import { IndianRupee, Clock3, FileText } from "lucide-react"
import { StatCard } from "@/components/shared/stat-card"
import { getBillingStaffStats } from "@/lib/mock-data/billing-staff-dashboard"
import { formatCurrency } from "@/lib/utils"

export default function BillingStaffDashboardPage() {
  const stats = getBillingStaffStats()

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Today's Collection"
          value={formatCurrency(stats.todaysCollection, { currency: "INR", locale: "en-IN", noDecimals: true })}
          change=""
          trend="up"
          icon={IndianRupee}
        />
        <StatCard
          label="Pending Payments"
          value={String(stats.pendingPayments)}
          change=""
          trend="down"
          icon={Clock3}
        />
        <StatCard
          label="Total Invoices"
          value={String(stats.totalInvoices)}
          change=""
          trend="up"
          icon={FileText}
        />
      </div>
    </div>
  )
}
