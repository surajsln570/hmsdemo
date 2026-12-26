"use client"

import { useEffect, useState } from "react"
import { UserRole } from "@/lib/mock-data/users"
import { DEFAULT_PERMISSIONS, PermissionLevel, PermissionMatrix } from "@/lib/permissions"

const KEY = "hms_permissions"

export function usePermissions() {
  const [permissions, setPermissionsState] = useState<PermissionMatrix>(DEFAULT_PERMISSIONS)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY)
      if (stored) {
        setPermissionsState(JSON.parse(stored))
      } else {
        localStorage.setItem(KEY, JSON.stringify(DEFAULT_PERMISSIONS))
      }
    } catch {}
    setLoaded(true)
  }, [])

  function setPermissions(updater: PermissionMatrix | ((prev: PermissionMatrix) => PermissionMatrix)) {
    setPermissionsState((prev) => {
      const next = typeof updater === "function" ? (updater as (p: PermissionMatrix) => PermissionMatrix)(prev) : updater
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }

  function getLevel(role: UserRole, moduleId: string): PermissionLevel {
    return permissions[role]?.[moduleId] ?? "none"
  }

  function setLevel(role: UserRole, moduleId: string, level: PermissionLevel) {
    setPermissions((prev) => ({
      ...prev,
      [role]: { ...prev[role], [moduleId]: level },
    }))
  }

  return { permissions, setPermissions, getLevel, setLevel, loaded }
}
