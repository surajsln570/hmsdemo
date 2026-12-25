import {
  Users,
  CalendarClock,
  BedDouble,
  IndianRupee,
  Contact,
  FlaskConical,
} from "lucide-react"
import { StatCard } from "@/components/shared/stat-card"
import { AdmissionsChart } from "@/components/admin/admissions-chart"
import { DepartmentChart } from "@/components/admin/department-chart"
import { RecentActivityTable } from "@/components/admin/recent-activity-table"
import { adminStats, AdminStat } from "@/lib/mock-data/admin-dashboard"

const iconMap: Record<AdminStat["icon"], typeof Users> = {
  patients: Users,
  appointments: CalendarClock,
  bed: BedDouble,
  revenue: IndianRupee,
  staff: Contact,
  lab: FlaskConical,
}

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {adminStats.map((stat) => (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            trend={stat.trend}
            icon={iconMap[stat.icon]}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <AdmissionsChart />
        <DepartmentChart />
      </div>

      <RecentActivityTable />
    </div>
  )
}
