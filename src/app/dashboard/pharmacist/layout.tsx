import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { PharmacistSidebar } from "@/components/pharmacist/pharmacist-sidebar"
import { Separator } from "@/components/ui/separator"

export default function PharmacistLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <PharmacistSidebar />
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <span className="text-sm font-medium">Pharmacist Dashboard</span>
        </header>
        <div className="flex-1 p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
