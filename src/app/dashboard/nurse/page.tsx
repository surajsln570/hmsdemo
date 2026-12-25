"use client"

import { useState } from "react"
import { Users, ClipboardList, BedDouble, Clock3, CheckCircle2 } from "lucide-react"
import { StatCard } from "@/components/shared/stat-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
import { nurseStats, nurseTasks, NurseStat, NurseTask } from "@/lib/mock-data/nurse-dashboard"

const iconMap: Record<NurseStat["icon"], typeof Users> = {
  patients: Users,
  tasks: ClipboardList,
  bed: BedDouble,
  shift: Clock3,
}

export default function NurseDashboardPage() {
  const [tasks, setTasks] = useState<NurseTask[]>(nurseTasks)

  function markDone(id: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status: "completed" } : t)))
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {nurseStats.map((stat) => (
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

      <Card>
        <CardHeader>
          <CardTitle>Today&apos;s Tasks</CardTitle>
          <CardDescription>Patient care tasks for your shift</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Task</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell>{task.patientName}</TableCell>
                  <TableCell>{task.task}</TableCell>
                  <TableCell>{task.time}</TableCell>
                  <TableCell>
                    <Badge variant={task.status === "completed" ? "secondary" : "default"} className="capitalize">
                      {task.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {task.status === "pending" && (
                      <Button variant="ghost" size="sm" onClick={() => markDone(task.id)}>
                        <CheckCircle2 className="mr-1 h-3.5 w-3.5" />
                        Mark Done
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
