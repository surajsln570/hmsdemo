import { Users, CalendarClock, UserPlus, Clock3 } from "lucide-react"
import { StatCard } from "@/components/shared/stat-card"
import { receptionistStats, ReceptionistStat } from "@/lib/mock-data/receptionist-dashboard"

const iconMap: Record<ReceptionistStat["icon"], typeof Users> = {
  registrations: UserPlus,
  appointments: CalendarClock,
  walkins: Users,
  pending: Clock3,
}

export default function ReceptionistDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {receptionistStats.map((stat) => (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            change=""
            trend="up"
            icon={iconMap[stat.icon]}
          />
        ))}
      </div>
    </div>
  )
}
