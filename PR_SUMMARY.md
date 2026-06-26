# Phase 1 School Management MVP Foundation

## What Was Built

- Next.js, TypeScript, and Tailwind CSS app scaffold.
- Responsive protected dashboard shell with reusable navigation and UI components.
- Mock login flow for Student, Teacher, Admin, and SuperAdmin roles.
- Role-aware dashboard redirects and route-level role guards.
- Admin setup scaffolds for school years, grade levels, sections, subjects, curriculum, grading periods, and teacher assignments.
- Student registration page and admin student review page with the required statuses: pending, for_review, accepted, enrolled, rejected, and archived.
- Audit log helper and audit log page scaffold.
- Supabase/Postgres-style schema migration and schema documentation for the Phase 1 entities.
- Phase 2 teacher grade encoding for assigned sections, subjects, and open grading periods.
- Curriculum-driven CSV template download, upload validation preview, and import flow.
- Student own-grade viewer and admin read-only grade records page.
- Grade import history and audit log hooks for grade create/update/import actions.

## How To Run Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

Useful validation command:

```bash
npm run check
```

## What Is Mocked For Now

- Authentication uses seeded local mock users in `src/lib/mock-data.ts`.
- Session state is stored in browser local storage.
- Admin setup records, student applications, teacher assignments, and audit logs are mock arrays.
- Student registration form submission only updates the local page state.
- Grade records, CSV import history, and grade audit logs use local storage through `src/lib/gradebook.ts`.
- Supabase environment variables are placeholders until a real Supabase project is connected.

## Testing Notes

- `npm run check`
- Verified teacher role guards still block other dashboards.
- Verified closed grading periods block manual grade save and CSV import.
- Verified invalid CSV rows show row-level errors.
- Verified duplicate CSV student rows are detected.
- Verified valid CSV preview can be imported.
- Verified student grade pages only read grades for the current student profile.

## Phase 3 Should Implement Next

- Supabase Auth integration for the four Phase 1 roles.
- Database-backed CRUD for admin setup pages.
- Persistent student application review workflows with audit log writes.
- Row-level security policies for school-scoped data.
- School-aware user provisioning for Admin, Teacher, and Student users.
- Database-backed grade encoding, CSV import persistence, and server-side audit logging.
- Payment and payment proof workflows using the existing schema foundation.
