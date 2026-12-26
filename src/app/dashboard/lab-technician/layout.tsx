import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { LabTechnicianSidebar } from "@/components/lab-technician/lab-technician-sidebar"
import { Separator } from "@/components/ui/separator"

export default function LabTechnicianLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <LabTechnicianSidebar />
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <span className="text-sm font-medium">Lab Technician Dashboard</span>
        </header>
        <div className="flex-1 p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
