"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BedGrid } from "@/components/admin/beds/bed-grid"
import { Ward } from "@/lib/mock-data/beds"

interface WardCardProps {
  ward: Ward
}

export function WardCard({ ward }: WardCardProps) {
  const [expanded, setExpanded] = useState(false)

  const total = ward.beds.length
  const occupied = ward.beds.filter((b) => b.status === "occupied").length
  const occupancyPct = Math.round((occupied / total) * 100)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle>{ward.name}</CardTitle>
          <CardDescription>{ward.department}</CardDescription>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setExpanded((e) => !e)}>
          {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {occupied} / {total} beds occupied
          </span>
          <span className="font-medium">{occupancyPct}%</span>
        </div>
        <Progress value={occupancyPct} />
        {expanded && <BedGrid beds={ward.beds} />}
      </CardContent>
    </Card>
  )
}
