markdown
# Hospital ERP Demo — Project State

## Goal
Build a demo hospital ERP to show a hospital administrator, deployed as a Vercel staging link.
Plans to connect to a NestJS backend later (not part of this demo phase).

## Stack
- Next.js (App Router), src/ directory, tsconfig alias "@/*" → "./src/*"
- Package manager: npm
- shadcn/ui (style: "radix-nova" — custom, CLI `add` sometimes silently fails; use interactive `npx shadcn@latest add` picker or create files manually)
- Tailwind CSS
- TanStack Table — pinned to v8 (v9 breaks shadcn table API)
- react-hook-form + zod (v4, works fine) + @hookform/resolvers — used for all forms
- lucide-react (icons)
- next-auth v5 (Auth.js, next-auth@beta), Credentials provider
- next-themes — dark mode (class attribute, matches globals.css `.dark` selector)
- No backend, no database — dummy/static data; patients, appointments, invoices, staff, and lab tests persist via localStorage (shared across roles); everything else is local useState seeded from mock data

## Roles & Auth
7 roles: admin, doctor, nurse, pharmacist, receptionist, billing_staff, lab_technician
(role value uses underscore, dashboard URL uses hyphen e.g. /dashboard/billing-staff)

Auth: NextAuth v5 Credentials provider, dummy users in src/lib/mock-data/users.ts.
Route protection via middleware.ts (checks session + role). Session persists across refresh.
Login page has a role-select dropdown that auto-fills demo credentials.

Demo logins:
- Admin: admin@citycare.com / Admin@123
- Doctor: doctor@citycare.com / Doctor@123
- Nurse: nurse@citycare.com / Nurse@123
- Pharmacist: pharmacist@citycare.com / Pharma@123
- Receptionist: reception@citycare.com / Reception@123
- Billing Staff: billing@citycare.com / Billing@123
- Lab Technician: labtech@citycare.com / LabTech@123

## Folder Structure

src/
  app/
    login/page.tsx
    providers.tsx (SessionProvider + next-themes ThemeProvider)
    layout.tsx
    dashboard/
      admin/ (layout, page, patients/, appointments/, beds/, staff/, billing/, settings/)
      doctor/ (layout, page, patients/, appointments/, settings/)
      nurse/ (layout, page, beds/, patients/, settings/)
      pharmacist/ (layout, page, prescriptions/, inventory/, settings/)
      receptionist/ (layout, page, patients/, appointments/, settings/)
      billing-staff/ (layout, page, billing/, settings/)
      lab-technician/ (layout, page, reports/, settings/)
    api/auth/[...nextauth]/route.ts
  auth.ts, auth.config.ts (at src/ root)
  types/next-auth.d.ts
  components/
    ui/ (shadcn generated, incl. manually-added form.tsx)
    shared/ (StatCard, SettingsContent)
    admin/ (sidebar, charts, patients/, appointments/, beds/, staff/, billing/ — reused by other roles)
    doctor/, nurse/, pharmacist/, receptionist/, billing-staff/, lab-technician/ (own sidebars)
  hooks/
    use-mobile.ts (shadcn default)
    use-patients.ts, use-appointments.ts, use-invoices.ts, use-staff.ts, use-lab-tests.ts
    (each: localStorage-backed state, shared across every role that touches that data)
  lib/
    utils.ts (cn, formatCurrency, getInitials — cn added manually, wasn't in original scaffold)
    mock-data/ (users, patients, appointments, beds, staff, billing, admin-dashboard,
      doctor-dashboard, nurse-dashboard, pharmacist-dashboard, receptionist-dashboard,
      billing-staff-dashboard, lab-technician-dashboard)
middleware.ts (at project root)


## Modules — Status (all complete)
1. Login Screen — role-based auth, role-select dropdown auto-fills credentials
2. Admin Dashboard — stat cards, admissions/department charts, recent activity table
3. Patient Management (shared via usePatients hook) — table, add/edit form, delete
4. Appointment Scheduling (shared via useAppointments hook) — table, add/edit form, delete
5. Bed/Ward Management — ward cards, occupancy %, expandable bed grid
6. Staff Directory (shared via useStaff hook) — table, add/edit form, delete
7. Billing/Invoice (shared via useInvoices hook) — table, dynamic line items, view dialog
8. Doctor module — dashboard, My Patients (read-only), Appointments (mark completed)
9. Nurse module — dashboard (tasks), Ward/Beds (reuses WardCard), Patients (admitted only)
10. Pharmacist module — dashboard, Prescriptions (mark dispensed), Inventory (stock levels)
11. Receptionist module — dashboard, reuses PatientsTable + AppointmentsTable
12. Billing Staff module — dashboard (collection stats), reuses BillingTable
13. Lab Technician module — dashboard, Lab Reports (shared via useLabTests hook, start/complete actions)
14. Settings — shared component across all roles, profile card + dark mode toggle (real) + notification toggles (local only)

## Deployment
Vercel: https://hospitalerp-navy.vercel.app
GitHub: surajsln570/hmsdemo, Vercel project name: hospital.erp
Env vars set: AUTH_SECRET, AUTH_URL

## Known Fixes Applied (for future reference)
- Pre-existing broken globals.css (missing theme preset imports) — removed broken @import lines
- cn util was missing from lib/utils.ts — added manually (clsx + tailwind-merge)
- @tanstack/react-table v9 installed by default — pinned to v8
- src/lib/data-table-features.ts (unused, TanStack v9 API) — deleted, was breaking build
- Stray trailing dot in auth.ts import ("@/auth.config.") — fixed
- vercel.json had a redirect sending all traffic to the original template author's domain — removed
- Applied a professional blue/slate theme to light + dark mode CSS variables

## Preferences (How Claude Should Respond Here)
- Only terminal commands to create/update files — never raw code to paste manually
- All files of a module combined into one PowerShell command, not one per file
- Mentor style: concise, step-by-step, minimal explanation unless asked