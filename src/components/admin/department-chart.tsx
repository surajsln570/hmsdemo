"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { departmentDistribution } from "@/lib/mock-data/admin-dashboard"

const chartConfig = {
  patients: {
    label: "Patients",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig

export function DepartmentChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Department-wise Patients</CardTitle>
        <CardDescription>Current active patients by department</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[260px] w-full">
          <BarChart data={departmentDistribution} layout="vertical">
            <CartesianGrid horizontal={false} />
            <XAxis type="number" tickLine={false} axisLine={false} />
            <YAxis
              dataKey="department"
              type="category"
              tickLine={false}
              axisLine={false}
              width={120}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar
              dataKey="patients"
              fill="var(--color-patients)"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
