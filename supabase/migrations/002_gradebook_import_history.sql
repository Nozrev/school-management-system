alter table student_grades
  add constraint student_grades_unique_student_subject_period_year
  unique (student_id, subject_id, grading_period_id, school_year_id);

create table grade_imports (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  teacher_id uuid not null references teachers(id),
  teacher_assignment_id uuid not null references teacher_assignments(id),
  grading_period_id uuid not null references grading_periods(id),
  imported_count integer not null default 0,
  status text not null default 'imported',
  created_at timestamptz not null default now()
);

create index grade_imports_teacher_created_idx on grade_imports(teacher_id, created_at desc);
