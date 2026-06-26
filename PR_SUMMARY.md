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
- Supabase environment variables are placeholders until a real Supabase project is connected.

## Phase 2 Should Implement Next

- Supabase Auth integration for the four Phase 1 roles.
- Database-backed CRUD for admin setup pages.
- Persistent student application review workflows with audit log writes.
- Row-level security policies for school-scoped data.
- School-aware user provisioning for Admin, Teacher, and Student users.
- Payment and payment proof workflows using the existing schema foundation.
