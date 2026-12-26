import { FlaskConical, Clock3, CheckCircle2 } from "lucide-react"
import { StatCard } from "@/components/shared/stat-card"
import { mockLabTests } from "@/lib/mock-data/lab-technician-dashboard"

export default function LabTechnicianDashboardPage() {
  const pending = mockLabTests.filter((t) => t.status === "pending").length
  const inProgress = mockLabTests.filter((t) => t.status === "in-progress").length
  const completedToday = mockLabTests.filter(
    (t) => t.status === "completed" && t.date === "2026-12-25"
  ).length

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Pending Tests" value={String(pending)} change="" trend="up" icon={Clock3} />
        <StatCard label="In Progress" value={String(inProgress)} change="" trend="up" icon={FlaskConical} />
        <StatCard label="Completed Today" value={String(completedToday)} change="" trend="up" icon={CheckCircle2} />
      </div>
    </div>
  )
}
