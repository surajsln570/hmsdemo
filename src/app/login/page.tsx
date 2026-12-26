"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { signIn, getSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Loader2 } from "lucide-react"

const roleHome: Record<string, string> = {
  admin: "/dashboard/admin",
  doctor: "/dashboard/doctor",
  nurse: "/dashboard/nurse",
  pharmacist: "/dashboard/pharmacist",
  receptionist: "/dashboard/receptionist",
  billing_staff: "/dashboard/billing-staff",
  lab_technician: "/dashboard/lab-technician",
}

const demoCredentials = [
  { role: "admin", label: "Admin", email: "admin@citycare.com", password: "Admin@123" },
  { role: "doctor", label: "Doctor", email: "doctor@citycare.com", password: "Doctor@123" },
  { role: "nurse", label: "Nurse", email: "nurse@citycare.com", password: "Nurse@123" },
  { role: "pharmacist", label: "Pharmacist", email: "pharmacist@citycare.com", password: "Pharma@123" },
  { role: "receptionist", label: "Receptionist", email: "reception@citycare.com", password: "Reception@123" },
  { role: "billing_staff", label: "Billing Staff", email: "billing@citycare.com", password: "Billing@123" },
  { role: "lab_technician", label: "Lab Technician", email: "labtech@citycare.com", password: "LabTech@123" },
]

export default function LoginPage() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  function handleRoleSelect(role: string) {
    setSelectedRole(role)
    const cred = demoCredentials.find((c) => c.role === role)
    if (cred) {
      setEmail(cred.email)
      setPassword(cred.password)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    })

    if (res?.error) {
      setError("Invalid email or password")
      setLoading(false)
      return
    }

    const session = await getSession()
    const role = session?.user?.role

    if (role && roleHome[role]) {
      router.push(roleHome[role])
    } else {
      router.push("/login")
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Hospital ERP</CardTitle>
          <CardDescription>Sign in to access your dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Select Role (Demo)</Label>
              <Select value={selectedRole} onValueChange={handleRoleSelect}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Choose a role to auto-fill credentials" />
                </SelectTrigger>
                <SelectContent>
                  {demoCredentials.map((cred) => (
                    <SelectItem key={cred.role} value={cred.role}>
                      {cred.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
