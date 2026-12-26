"use client"

import { useSession } from "next-auth/react"
import { ShieldAlert } from "lucide-react"
import { usePermissions } from "@/hooks/use-permissions"
import { PermissionLevel } from "@/lib/permissions"
import { UserRole } from "@/lib/mock-data/users"

interface PermissionGuardProps {
  moduleId: string
  requireLevel?: PermissionLevel
  children: (level: PermissionLevel) => React.ReactNode
}

export function PermissionGuard({ moduleId, requireLevel = "view", children }: PermissionGuardProps) {
  const { data: session } = useSession()
  const { getLevel, loaded } = usePermissions()

  const role = session?.user?.role as UserRole | undefined

  if (!loaded || !role) return null

  const level = getLevel(role, moduleId)
  const hasAccess = requireLevel === "view" ? level !== "none" : level === "edit"

  if (!hasAccess) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-12 text-center">
        <ShieldAlert className="h-8 w-8 text-muted-foreground" />
        <p className="font-medium">Access Restricted</p>
        <p className="text-sm text-muted-foreground">
          You don&apos;t have permission to view this module. Contact your administrator.
        </p>
      </div>
    )
  }

  return <>{children(level)}</>
}
