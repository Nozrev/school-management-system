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
- Phase 3 payment QR settings for Admin and SuperAdmin.
- Tuition and fee setup by school year, grade level, and payment plan.
- Student payment dashboard with QR instructions and proof submission.
- Admin payment proof review with approval, rejection, status updates, and audit logs.
- Enrollment review actions for accepted, enrolled, rejected, and archived application states.
- Client-facing student journey document for school decision-makers.
- Search/filter controls for admin setup, student review, student directory, payment review, grade records, and audit logs.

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
- Payment QR settings, proof images, payment records, proof review state, and enrollment review state use browser local storage through `src/lib/payments.ts`.
- Payment plans are mocked locally and drive student assessed balances by school year and grade level.
- Payment proof images are stored as local data URLs in mock mode; later this should move to Supabase Storage.
- Supabase environment variables are placeholders until a real Supabase project is connected.

## Testing Notes

- `npm run check`
- Verified teacher role guards still block other dashboards.
- Verified closed grading periods block manual grade save and CSV import.
- Verified invalid CSV rows show row-level errors.
- Verified duplicate CSV student rows are detected.
- Verified valid CSV preview can be imported.
- Verified student grade pages only read grades for the current student profile.
- Verified student payment page does not show another student's payments.
- Verified student can submit mock proof and pending proof is held for review.
- Verified admin can approve partial and full payments.
- Verified admin can reject proof only with a rejection reason.
- Verified rejected proofs remain visible to the student.
- Verified payment and QR audit actions appear in audit logs.
- Verified payment setup replaced the fixed per-student demo amount with configurable payment plans.

## Phase 4 Should Implement Next

- Supabase Auth integration for the four Phase 1 roles.
- Database-backed CRUD for admin setup pages.
- Persistent student application review workflows with audit log writes.
- Row-level security policies for school-scoped data.
- School-aware user provisioning for Admin, Teacher, and Student users.
- Database-backed grade encoding, CSV import persistence, and server-side audit logging.
- Supabase Storage-backed payment proof uploads and database-backed payment proof review.

## Client Review Document

- Added `CLIENT_STUDENT_JOURNEY.md` for a non-technical walkthrough from registration through enrollment, grading, payments, proposed clearance, and graduation.
