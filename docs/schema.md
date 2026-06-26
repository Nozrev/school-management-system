# Schema Foundation

The Phase 1 schema is designed for Supabase/Postgres and future multi-school support.

Major school-owned tables include `school_id`: users, students, teachers, school_years, grade_levels, sections, subjects, curriculum, teacher_assignments, grading_periods, student_grades, payments, payment_proofs, and audit_logs.

## Tables

- `schools` - platform-level school records.
- `users` - role-bearing app users: Student, Teacher, Admin, SuperAdmin.
- `students` - student profile and registration status.
- `teachers` - teacher profile connected to a user.
- `school_years` - academic year records.
- `grade_levels` - grade catalog.
- `sections` - section records by grade level and school year.
- `subjects` - subject catalog, independent from student records.
- `curriculum` - grade-level-to-subject mapping.
- `teacher_assignments` - teacher, section, subject, curriculum, and school year links.
- `grading_periods` - grading windows.
- `student_grades` - grade records by student, subject, period, and assignment.
- `grade_imports` - CSV import history for successful teacher grade imports.
- `payments` - billing/payment records.
- `payment_proofs` - uploaded proof metadata.
- `audit_logs` - sensitive action history.

Student registration statuses are `pending`, `for_review`, `accepted`, `enrolled`, `rejected`, and `archived`.

Phase 2 adds a unique grade identity across `student_id`, `subject_id`, `grading_period_id`, and `school_year_id` so authorized teachers update the existing grade row instead of creating duplicates.
