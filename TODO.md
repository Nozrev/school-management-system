# School Management MVP TODO

## Phase 1: Foundation

- [x] Use roles only for Student, Teacher, Admin, and SuperAdmin.
- [x] Scaffold a Next.js, TypeScript, and Tailwind CSS application.
- [x] Add seed/mock users and role-based dashboard routing.
- [x] Create a protected dashboard shell with reusable navigation.
- [x] Add Supabase/Postgres-style schema documentation and migration SQL.
- [x] Include school_id on major school-owned tables for future multi-school support.
- [x] Add admin setup scaffolds for school years, grade levels, sections, subjects, curriculum, grading periods, and teacher assignments.
- [x] Add student registration and admin review scaffolds.
- [x] Add audit log helper and audit log page scaffold.
- [x] Document how to connect Supabase later.

## Explicitly Out of Scope For Phase 1

- [ ] Parent role.
- [ ] Attendance tracking.
- [ ] Messaging or communication features.

## Phase 2: Teacher Gradebook

- [x] Add assigned class and section view for teachers.
- [x] Add manual grade entry for assigned section, subject, and open grading period.
- [x] Generate curriculum-driven CSV templates with one row per student per subject.
- [x] Validate CSV uploads with row-level errors before import.
- [x] Detect duplicate CSV student rows.
- [x] Add grade import history.
- [x] Add student own-grade viewing.
- [x] Add admin read-only grade visibility.
