# School Management System

Phase 1 is a Next.js foundation for a multi-school management system. It includes role-aware mock authentication, protected dashboards, school setup scaffolds, student registration review, audit log scaffolding, and a Supabase/Postgres-style schema.

## Current Scope

The only roles are Student, Teacher, Admin, and SuperAdmin.

Phase 3 intentionally still does not include Parent access, attendance tracking, or messaging.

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

## Client Review Document

For a non-technical walkthrough of the full student journey, see `CLIENT_STUDENT_JOURNEY.md`.

## Mock Login Accounts

Use any of these emails on the login page. Password is not validated in the mock auth flow. See `DEMO_USERS.md` for what each account can test.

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
5. Replace mock data reads in `src/lib/mock-data.ts` and gradebook operations in `src/lib/gradebook.ts` with typed Supabase queries.
6. Route sensitive mutations through `src/lib/audit.ts` so they create records in `audit_logs`.

Detailed module mapping and storage notes are in `docs/supabase-migration.md`.

## Phase 2 Gradebook

Phase 2 adds teacher grade encoding and curriculum-driven CSV import:

- Teachers see assigned sections and subjects from teacher assignments.
- Teachers manually save grades only for assigned section, subject, school year, and open grading period combinations.
- CSV templates are generated from the selected teacher assignment, subject, section, and grading period.
- CSV uploads show a validation preview before saving.
- CSV imports are rejected if headers, student membership, subject, grading period, grade values, duplicates, authorization, or open-period rules fail.
- Students can view only their own grades.
- Admins can view grade records across sections and subjects with read-only filters.

Grade and import data are still mocked locally for now, with logic isolated in `src/lib/gradebook.ts`.

## Phase 3 Payments

Phase 3 adds the payment workflow:

- Admins and SuperAdmins configure tuition/payment plans by school year and grade level.
- Admins and SuperAdmins manage the school payment QR code, account details, instructions, and notes.
- Students view enrollment and payment status together, scan the QR code, and submit proof with amount, optional reference number, and notes.
- Payment proof images are stored as browser-local data URLs in mock mode.
- Admins and SuperAdmins review proofs, approve valid proofs, or reject with a required reason.
- Payment status is recalculated from approved amount and pending proofs: `unpaid`, `pending_verification`, `partially_paid`, or `paid`.
- Rejected proofs remain visible to students, and students may submit separate new proofs after rejection.
- Student registration review now supports enrollment status changes and logs them.
- QR updates, proof submission, approval, rejection, payment status changes, and enrollment changes are logged.

Payment logic is isolated in `src/lib/payments.ts`. Payment amounts now come from grade-level payment plans instead of fixed student amounts. Later, replace local data URL storage with Supabase Storage and store file paths in `payment_proofs.storage_path`.

## Phase 4 Direction

Phase 4 should replace the browser mock auth with Supabase Auth, connect admin setup pages, gradebook workflows, and payment workflows to Postgres CRUD operations, add row-level security policies, and persist audit logs server-side.

## Project Structure

- `src/app` - Next.js App Router pages and layouts.
- `src/components` - Reusable UI and dashboard components.
- `src/lib` - Shared types, mock data, auth, navigation, and audit helpers.
- `supabase/migrations` - Postgres schema foundation.
- `docs/schema.md` - Human-readable schema notes.
