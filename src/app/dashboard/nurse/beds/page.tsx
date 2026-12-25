import { WardCard } from "@/components/admin/beds/ward-card"
import { mockWards } from "@/lib/mock-data/beds"

export default function NurseBedsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Ward / Beds</h1>
        <p className="text-sm text-muted-foreground">
          Monitor bed availability in your wards
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {mockWards.map((ward) => (
          <WardCard key={ward.id} ward={ward} />
        ))}
      </div>
    </div>
  )
}
