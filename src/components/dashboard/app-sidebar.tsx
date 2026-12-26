"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import { LogOut } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MODULES, ALWAYS_AVAILABLE, ADMIN_ONLY_MODULE } from "@/lib/permissions"
import { usePermissions } from "@/hooks/use-permissions"
import { UserRole } from "@/lib/mock-data/users"

export function AppSidebar() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const { getLevel, loaded } = usePermissions()

  const role = session?.user?.role as UserRole | undefined
  const name = session?.user?.name ?? ""

  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  const visibleModules = role && loaded
    ? MODULES.filter((m) => getLevel(role, m.id) !== "none")
    : []

  const DashboardItem = ALWAYS_AVAILABLE[0]
  const SettingsItem = ALWAYS_AVAILABLE[1]
  const DashboardIcon = DashboardItem.icon
  const SettingsIcon = SettingsItem.icon
  const PermissionsIcon = ADMIN_ONLY_MODULE.icon

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-1.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground font-semibold">
            H
          </div>
          <span className="font-semibold">CityCare ERP</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === DashboardItem.route}>
                  <Link href={DashboardItem.route}>
                    <DashboardIcon />
                    <span>{DashboardItem.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              {visibleModules.map((item) => {
                const ItemIcon = item.icon
                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton asChild isActive={pathname === item.route}>
                      <Link href={item.route}>
                        <ItemIcon />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
              {role === "admin" && (
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive={pathname === ADMIN_ONLY_MODULE.route}>
                    <Link href={ADMIN_ONLY_MODULE.route}>
                      <PermissionsIcon />
                      <span>{ADMIN_ONLY_MODULE.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === SettingsItem.route}>
                  <Link href={SettingsItem.route}>
                    <SettingsIcon />
                    <span>{SettingsItem.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-2 px-2 py-1.5">
              <Avatar className="h-8 w-8">
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col text-sm">
                <span className="font-medium">{name}</span>
                <span className="text-xs text-muted-foreground capitalize">{role?.replace("_", " ")}</span>
              </div>
            </div>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={() => signOut({ callbackUrl: "/login" })}>
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
