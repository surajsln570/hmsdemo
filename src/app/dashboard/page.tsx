"use client"

import Link from "next/link"
import { useSession } from "next-auth/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MODULES } from "@/lib/permissions"
import { usePermissions } from "@/hooks/use-permissions"
import { UserRole } from "@/lib/mock-data/users"

export default function DashboardHomePage() {
  const { data: session } = useSession()
  const { getLevel, loaded } = usePermissions()

  const role = session?.user?.role as UserRole | undefined
  const name = session?.user?.name ?? ""

  const accessible = role && loaded ? MODULES.filter((m) => getLevel(role, m.id) !== "none") : []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Welcome, {name}</h1>
        <p className="text-sm text-muted-foreground capitalize">{role?.replace("_", " ")}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {accessible.map((m) => (
          <Link key={m.id} href={m.route}>
            <Card className="transition-colors hover:bg-muted/50">
              <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                <m.icon className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle className="text-base">{m.label}</CardTitle>
                  <CardDescription>
                    {getLevel(role as UserRole, m.id) === "edit" ? "Full access" : "View only"}
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
      {accessible.length === 0 && (
        <p className="text-sm text-muted-foreground">
          No modules assigned yet. Contact your administrator.
        </p>
      )}
    </div>
  )
}
