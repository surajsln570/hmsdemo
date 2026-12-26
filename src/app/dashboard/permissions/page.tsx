"use client"

import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { usePermissions } from "@/hooks/use-permissions"
import { MODULES } from "@/lib/permissions"
import { UserRole } from "@/lib/mock-data/users"

const ROLES: { value: UserRole; label: string }[] = [
  { value: "admin", label: "Admin" },
  { value: "doctor", label: "Doctor" },
  { value: "nurse", label: "Nurse" },
  { value: "pharmacist", label: "Pharmacist" },
  { value: "receptionist", label: "Receptionist" },
  { value: "billing_staff", label: "Billing Staff" },
  { value: "lab_technician", label: "Lab Technician" },
]

export default function PermissionsPage() {
  const { getLevel, setLevel, loaded } = usePermissions()
  const [, forceRender] = useState(0)

  if (!loaded) return null

  function cycleLevel(role: UserRole, moduleId: string) {
    const current = getLevel(role, moduleId)
    const next = current === "none" ? "view" : current === "view" ? "edit" : "none"
    setLevel(role, moduleId, next)
    forceRender((n) => n + 1)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Role Permissions</h1>
        <p className="text-sm text-muted-foreground">
          Click a cell to cycle: None ? View ? Edit ? None
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Permission Matrix</CardTitle>
          <CardDescription>Controls what each role can access</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Module</TableHead>
                  {ROLES.map((r) => (
                    <TableHead key={r.value} className="text-center">{r.label}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {MODULES.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell className="font-medium">{m.label}</TableCell>
                    {ROLES.map((r) => {
                      const level = getLevel(r.value, m.id)
                      return (
                        <TableCell key={r.value} className="text-center">
                          <button
                            type="button"
                            onClick={() => cycleLevel(r.value, m.id)}
                            className={
                              level === "edit"
                                ? "rounded px-2 py-1 text-xs font-medium bg-primary text-primary-foreground"
                                : level === "view"
                                ? "rounded px-2 py-1 text-xs font-medium bg-secondary text-secondary-foreground"
                                : "rounded px-2 py-1 text-xs font-medium bg-muted text-muted-foreground"
                            }
                          >
                            {level === "edit" ? "Edit" : level === "view" ? "View" : "None"}
                          </button>
                        </TableCell>
                      )
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
