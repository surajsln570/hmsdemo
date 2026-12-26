import { UserRole } from "@/lib/mock-data/users"
import {
  LayoutDashboard,
  Users,
  CalendarClock,
  BedDouble,
  Contact,
  Receipt,
  FileText,
  PackageSearch,
  FlaskConical,
  Settings,
  ShieldCheck,
  LucideIcon,
} from "lucide-react"

export type PermissionLevel = "none" | "view" | "edit"

export interface ModuleDef {
  id: string
  label: string
  route: string
  icon: LucideIcon
}

export const MODULES: ModuleDef[] = [
  { id: "patients", label: "Patients", route: "/dashboard/patients", icon: Users },
  { id: "appointments", label: "Appointments", route: "/dashboard/appointments", icon: CalendarClock },
  { id: "beds", label: "Bed / Ward", route: "/dashboard/beds", icon: BedDouble },
  { id: "staff", label: "Staff Directory", route: "/dashboard/staff", icon: Contact },
  { id: "billing", label: "Billing / Invoice", route: "/dashboard/billing", icon: Receipt },
  { id: "prescriptions", label: "Prescriptions", route: "/dashboard/prescriptions", icon: FileText },
  { id: "inventory", label: "Inventory", route: "/dashboard/inventory", icon: PackageSearch },
  { id: "lab-reports", label: "Lab Reports", route: "/dashboard/lab-reports", icon: FlaskConical },
]

export const ALWAYS_AVAILABLE = [
  { id: "dashboard", label: "Dashboard", route: "/dashboard", icon: LayoutDashboard },
  { id: "settings", label: "Settings", route: "/dashboard/settings", icon: Settings },
]

export const ADMIN_ONLY_MODULE = {
  id: "permissions",
  label: "Role Permissions",
  route: "/dashboard/permissions",
  icon: ShieldCheck,
}

export type PermissionMatrix = Record<UserRole, Record<string, PermissionLevel>>

export const DEFAULT_PERMISSIONS: PermissionMatrix = {
  admin: {
    patients: "edit",
    appointments: "edit",
    beds: "edit",
    staff: "edit",
    billing: "edit",
    prescriptions: "edit",
    inventory: "edit",
    "lab-reports": "edit",
  },
  doctor: {
    patients: "view",
    appointments: "edit",
    beds: "none",
    staff: "none",
    billing: "none",
    prescriptions: "none",
    inventory: "none",
    "lab-reports": "none",
  },
  nurse: {
    patients: "view",
    appointments: "none",
    beds: "view",
    staff: "none",
    billing: "none",
    prescriptions: "none",
    inventory: "none",
    "lab-reports": "none",
  },
  pharmacist: {
    patients: "none",
    appointments: "none",
    beds: "none",
    staff: "none",
    billing: "none",
    prescriptions: "edit",
    inventory: "edit",
    "lab-reports": "none",
  },
  receptionist: {
    patients: "edit",
    appointments: "edit",
    beds: "none",
    staff: "none",
    billing: "none",
    prescriptions: "none",
    inventory: "none",
    "lab-reports": "none",
  },
  billing_staff: {
    patients: "none",
    appointments: "none",
    beds: "none",
    staff: "none",
    billing: "edit",
    prescriptions: "none",
    inventory: "none",
    "lab-reports": "none",
  },
  lab_technician: {
    patients: "none",
    appointments: "none",
    beds: "none",
    staff: "none",
    billing: "none",
    prescriptions: "none",
    inventory: "none",
    "lab-reports": "edit",
  },
}
