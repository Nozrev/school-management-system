create extension if not exists "pgcrypto";

create type user_role as enum ('Student', 'Teacher', 'Admin', 'SuperAdmin');
create type student_status as enum ('pending', 'for_review', 'accepted', 'enrolled', 'rejected', 'archived');
create type record_status as enum ('active', 'draft', 'archived');
create type payment_status as enum ('pending', 'for_review', 'accepted', 'rejected');

create table schools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,
  city text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table users (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references schools(id),
  auth_user_id uuid unique,
  full_name text not null,
  email text not null unique,
  role user_role not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table students (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  user_id uuid references users(id),
  student_number text,
  full_name text not null,
  email text,
  status student_status not null default 'pending',
  current_grade_level_id uuid,
  current_section_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table teachers (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  user_id uuid not null references users(id),
  employee_number text,
  full_name text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table school_years (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  name text not null,
  starts_on date,
  ends_on date,
  status record_status not null default 'draft',
  created_at timestamptz not null default now()
);

create table grade_levels (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  name text not null,
  sort_order integer not null default 0,
  status record_status not null default 'active'
);

create table sections (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  school_year_id uuid not null references school_years(id),
  grade_level_id uuid not null references grade_levels(id),
  adviser_teacher_id uuid references teachers(id),
  name text not null,
  status record_status not null default 'active'
);

alter table students
  add constraint students_current_grade_level_id_fkey foreign key (current_grade_level_id) references grade_levels(id),
  add constraint students_current_section_id_fkey foreign key (current_section_id) references sections(id);

create table subjects (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  code text,
  name text not null,
  status record_status not null default 'active'
);

create table curriculum (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  school_year_id uuid not null references school_years(id),
  grade_level_id uuid not null references grade_levels(id),
  subject_id uuid not null references subjects(id),
  status record_status not null default 'active',
  unique (school_id, school_year_id, grade_level_id, subject_id)
);

create table teacher_assignments (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  school_year_id uuid not null references school_years(id),
  teacher_id uuid not null references teachers(id),
  section_id uuid not null references sections(id),
  subject_id uuid not null references subjects(id),
  curriculum_id uuid references curriculum(id),
  status record_status not null default 'active'
);

create table grading_periods (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  school_year_id uuid not null references school_years(id),
  name text not null,
  starts_on date,
  ends_on date,
  sort_order integer not null default 0,
  status record_status not null default 'draft'
);

create table student_grades (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  student_id uuid not null references students(id),
  school_year_id uuid not null references school_years(id),
  grading_period_id uuid not null references grading_periods(id),
  subject_id uuid not null references subjects(id),
  teacher_assignment_id uuid references teacher_assignments(id),
  grade numeric(5,2),
  remarks text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table payments (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  student_id uuid not null references students(id),
  school_year_id uuid references school_years(id),
  amount numeric(12,2) not null,
  currency text not null default 'PHP',
  status payment_status not null default 'pending',
  due_on date,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create table payment_proofs (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  payment_id uuid not null references payments(id),
  uploaded_by_user_id uuid references users(id),
  storage_path text not null,
  status payment_status not null default 'pending',
  reviewed_by_user_id uuid references users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table audit_logs (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references schools(id),
  actor_user_id uuid references users(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index users_school_id_idx on users(school_id);
create index students_school_id_status_idx on students(school_id, status);
create index teachers_school_id_idx on teachers(school_id);
create index sections_school_year_id_idx on sections(school_year_id);
create index curriculum_school_grade_subject_idx on curriculum(school_id, grade_level_id, subject_id);
create index student_grades_student_period_idx on student_grades(student_id, grading_period_id);
create index payments_student_status_idx on payments(student_id, status);
create index audit_logs_school_created_idx on audit_logs(school_id, created_at desc);
