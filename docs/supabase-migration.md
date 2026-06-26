# Supabase Migration Path

This MVP currently uses isolated mock/local data modules so each feature can be replaced with Supabase without rewriting UI components.

## Local Data Modules

| Module | Current responsibility | Supabase tables |
| --- | --- | --- |
| `src/lib/mock-data.ts` | Seed data for schools, users, academics, assignments, students, grades, payments, and proofs. | All schema tables as seed rows. |
| `src/lib/auth.ts` | Mock login and role redirect using browser local storage. | Supabase Auth plus `users`. |
| `src/lib/gradebook.ts` | Teacher authorization, manual grade saves, CSV template generation, CSV validation/import, grade import history. | `teacher_assignments`, `students`, `subjects`, `grading_periods`, `student_grades`, `grade_imports`, `audit_logs`. |
| `src/lib/payments.ts` | QR settings, student payment proof submission, admin proof review, payment status updates, enrollment status changes. | `school_payment_settings`, `payments`, `payment_proofs`, `students`, `audit_logs`. |
| `src/lib/audit.ts` | Audit log creation helper. | `audit_logs`. |

## Storage

Move these browser-local data URLs to Supabase Storage:

- School payment QR images.
- Student payment proof screenshots.

Recommended storage paths:

- `schools/{school_id}/payment-qr/current`
- `schools/{school_id}/payments/{payment_id}/proofs/{proof_id}`

Store the resulting path in `school_payment_settings.qr_code_storage_path` and `payment_proofs.storage_path`.

## Security Policies

Add row-level security policies before using real data:

- Students can read only their own student, grade, payment, and proof records.
- Students can insert payment proofs only for their own payment records.
- Teachers can read assigned sections/students and write grades only through active teacher assignments and open grading periods.
- Admins can manage records within their `school_id`.
- SuperAdmins can manage all schools.
- Audit logs should be append-only from trusted server actions.

## Server Actions/API

When replacing local storage, move sensitive operations out of client-only functions:

- Grade save/import.
- Payment proof submission.
- Payment proof approval/rejection.
- Enrollment status changes.
- QR settings update.

Each operation should re-check role, school scope, ownership, and record status server-side before writing.
