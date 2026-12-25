import {
  CalendarClock,
  Users,
  FlaskConical,
  Clock,
} from "lucide-react"
import { StatCard } from "@/components/shared/stat-card"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  doctorStats,
  doctorTodayAppointments,
  doctorAssignedPatients,
  DoctorStat,
} from "@/lib/mock-data/doctor-dashboard"

const iconMap: Record<DoctorStat["icon"], typeof CalendarClock> = {
  appointments: CalendarClock,
  patients: Users,
  reports: FlaskConical,
  pending: Clock,
}

const appointmentStatusVariant: Record<string, "default" | "secondary" | "outline"> = {
  completed: "secondary",
  scheduled: "default",
  cancelled: "outline",
}

const patientStatusVariant: Record<string, "default" | "secondary" | "outline"> = {
  admitted: "default",
  opd: "secondary",
  discharged: "outline",
}

export default function DoctorDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {doctorStats.map((stat) => (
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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Today&apos;s Appointments</CardTitle>
            <CardDescription>Your schedule for today</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {doctorTodayAppointments.map((apt) => (
                  <TableRow key={apt.id}>
                    <TableCell>{apt.patientName}</TableCell>
                    <TableCell>{apt.time}</TableCell>
                    <TableCell className="capitalize">{apt.type}</TableCell>
                    <TableCell>
                      <Badge variant={appointmentStatusVariant[apt.status]} className="capitalize">
                        {apt.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Assigned Patients</CardTitle>
            <CardDescription>Patients under your care</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Age</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {doctorAssignedPatients.map((patient) => (
                  <TableRow key={patient.id}>
                    <TableCell>{patient.name}</TableCell>
                    <TableCell>{patient.age}</TableCell>
                    <TableCell>{patient.department}</TableCell>
                    <TableCell>
                      <Badge variant={patientStatusVariant[patient.status]} className="capitalize">
                        {patient.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
