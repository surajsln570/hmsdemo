"use client"

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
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
import { admissionsTrend } from "@/lib/mock-data/admin-dashboard"

const chartConfig = {
  admissions: {
    label: "Admissions",
    color: "var(--chart-1)",
  },
  discharges: {
    label: "Discharges",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export function AdmissionsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Admissions & Discharges</CardTitle>
        <CardDescription>Last 7 days</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[260px] w-full">
          <AreaChart data={admissionsTrend}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              dataKey="admissions"
              type="monotone"
              fill="var(--color-admissions)"
              fillOpacity={0.2}
              stroke="var(--color-admissions)"
              strokeWidth={2}
            />
            <Area
              dataKey="discharges"
              type="monotone"
              fill="var(--color-discharges)"
              fillOpacity={0.2}
              stroke="var(--color-discharges)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
