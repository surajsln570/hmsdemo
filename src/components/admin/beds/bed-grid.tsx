import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Bed, BedStatus } from "@/lib/mock-data/beds"

const statusStyles: Record<BedStatus, string> = {
  occupied: "bg-red-50 border-red-200 text-red-700 dark:bg-red-950 dark:border-red-900 dark:text-red-300",
  vacant: "bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950 dark:border-emerald-900 dark:text-emerald-300",
  cleaning: "bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950 dark:border-amber-900 dark:text-amber-300",
}

const statusLabel: Record<BedStatus, string> = {
  occupied: "Occupied",
  vacant: "Vacant",
  cleaning: "Cleaning",
}

interface BedGridProps {
  beds: Bed[]
}

export function BedGrid({ beds }: BedGridProps) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {beds.map((bed) => (
        <div
          key={bed.bedNo}
          className={cn(
            "flex flex-col gap-1 rounded-md border p-3 text-sm",
            statusStyles[bed.status]
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-medium">{bed.bedNo}</span>
            <Badge variant="outline" className="text-[10px]">
              {statusLabel[bed.status]}
            </Badge>
          </div>
          {bed.patientName && (
            <span className="truncate text-xs opacity-80">{bed.patientName}</span>
          )}
        </div>
      ))}
    </div>
  )
}
