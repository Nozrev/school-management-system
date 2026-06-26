# School Management System

Phase 1 is a Next.js foundation for a multi-school management system. It includes role-aware mock authentication, protected dashboards, school setup scaffolds, student registration review, audit log scaffolding, and a Supabase/Postgres-style schema.

## Current Scope

The only roles are Student, Teacher, Admin, and SuperAdmin.

Phase 1 intentionally does not include Parent access, attendance tracking, messaging, or CSV import.

## Requirements

- Node.js 20 or newer.
- npm 10 or newer.

## Run Locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment example:

   ```bash
   cp .env.example .env.local
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000.

## Validate Changes

Run the full local check before opening or updating a PR:

```bash
npm run check
```

This runs TypeScript, ESLint, and a production build.

## Mock Login Accounts

Use any of these emails on the login page. Password is not validated in Phase 1.

| Role | Email |
| --- | --- |
| SuperAdmin | superadmin@demo.test |
| Admin | admin@demo.test |
| Teacher | teacher@demo.test |
| Student | student@demo.test |

## Supabase Later

The app currently uses local mock data in `src/lib/mock-data.ts` and browser local storage in `src/lib/auth.ts`.

To connect Supabase later:

1. Create a Supabase project.
2. Apply `supabase/migrations/001_initial_schema.sql`.
3. Add the values from Supabase to `.env.local`.
4. Replace the mock auth functions in `src/lib/auth.ts` with Supabase Auth.
5. Replace mock data reads in `src/lib/mock-data.ts` with typed Supabase queries.
6. Route sensitive mutations through `src/lib/audit.ts` so they create records in `audit_logs`.

## Phase 2 Direction

Phase 2 should replace the browser mock auth with Supabase Auth, connect the admin setup pages to Postgres CRUD operations, persist student applications and review status changes, add row-level security policies, and write audit log rows for sensitive mutations.

## Project Structure

- `src/app` - Next.js App Router pages and layouts.
- `src/components` - Reusable UI and dashboard components.
- `src/lib` - Shared types, mock data, auth, navigation, and audit helpers.
- `supabase/migrations` - Postgres schema foundation.
- `docs/schema.md` - Human-readable schema notes.
