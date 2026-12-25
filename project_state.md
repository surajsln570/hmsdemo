# Hospital ERP Demo — Project State

## Goal
Demo hospital ERP to show a hospital administrator. Deployed as a Vercel staging link.
Later connected to a separate NestJS backend (not part of this demo phase).

## Stack
- Next.js (App Router)
- shadcn/ui (preferred over custom components)
- Tailwind CSS
- TanStack Table (for tabular data)
- lucide-react (icons)
- No backend, no database — dummy/static data only, must look realistic

## Conventions
- Component-based structure, no single-file dumping
- Reusable components placed in /components, feature-specific ones grouped by module
- Pages fetch dummy data from local constants/mock files, not inline in page.tsx

## Folder Structure (update as it grows)
app/
  (dashboard)/
components/
  ui/            # shadcn generated
  shared/        # reusable custom (e.g. StatCard, PageHeader)
  <module>/      # module-specific components
lib/
  mock-data/     # dummy data per module

## Roles
Admin, Doctor, Nurse/Staff, Pharmacist

## Modules — Build Order & Status
1. Admin Dashboard — pending
2. Patient Management — pending
3. Appointment Scheduling — pending
4. Bed/Ward Occupancy — pending
5. Staff Directory — pending
6. Billing/Invoice — pending
7. Login Screen — pending

## Key Decisions Log
- (add date + decision each session, e.g. "2026-12-24: Admin Dashboard uses shadcn Card + Tabs")

## Next Task
<fill before pasting into new chat>