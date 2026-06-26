alter type payment_status add value if not exists 'unpaid';
alter type payment_status add value if not exists 'pending_verification';
alter type payment_status add value if not exists 'partially_paid';
alter type payment_status add value if not exists 'paid';
alter type payment_status add value if not exists 'approved';

alter table payments
  add column if not exists amount_due numeric(12,2) not null default 0,
  add column if not exists amount_paid numeric(12,2) not null default 0;

alter table payment_proofs
  add column if not exists student_id uuid references students(id),
  add column if not exists amount_paid numeric(12,2) not null default 0,
  add column if not exists reference_number text,
  add column if not exists notes text,
  add column if not exists rejection_reason text;

create table school_payment_settings (
  school_id uuid primary key references schools(id),
  qr_code_storage_path text,
  instructions text,
  account_name text,
  payment_label text,
  notes text,
  updated_by_user_id uuid references users(id),
  updated_at timestamptz not null default now()
);

create table payment_plans (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  school_year_id uuid not null references school_years(id),
  grade_level_id uuid not null references grade_levels(id),
  name text not null,
  plan_type text not null,
  total_amount numeric(12,2) not null,
  downpayment_amount numeric(12,2),
  installments jsonb not null default '[]',
  notes text,
  status record_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table payments
  add column if not exists payment_plan_id uuid references payment_plans(id),
  add column if not exists discount_amount numeric(12,2),
  add column if not exists discount_reason text;

create index payment_proofs_student_status_idx on payment_proofs(student_id, status);
create index payment_plans_school_year_grade_idx on payment_plans(school_id, school_year_id, grade_level_id);
