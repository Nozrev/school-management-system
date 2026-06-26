alter type payment_status add value if not exists 'unpaid';
alter type payment_status add value if not exists 'pending_verification';
alter type payment_status add value if not exists 'partially_paid';
alter type payment_status add value if not exists 'paid';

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

create index payment_proofs_student_status_idx on payment_proofs(student_id, status);
