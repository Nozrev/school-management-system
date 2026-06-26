export type UserRole = "Student" | "Teacher" | "Admin" | "SuperAdmin";

export type StudentStatus =
  | "pending"
  | "for_review"
  | "accepted"
  | "enrolled"
  | "rejected"
  | "archived";

export type PaymentStatus =
  | "unpaid"
  | "pending_verification"
  | "partially_paid"
  | "paid"
  | "rejected";

export type PaymentProofStatus = "pending" | "approved" | "rejected";
export type PaymentPlanType = "full" | "quarterly" | "monthly" | "custom";

export type User = {
  id: string;
  school_id: string | null;
  name: string;
  email: string;
  role: UserRole;
};

export type School = {
  id: string;
  name: string;
  code: string;
  city: string;
};

export type SetupRecord = {
  id: string;
  school_id: string;
  name: string;
  status: "active" | "draft" | "archived";
  description?: string;
};

export type SchoolYear = SetupRecord & {
  starts_on?: string;
  ends_on?: string;
};

export type GradeLevel = SetupRecord & {
  sort_order: number;
};

export type Section = SetupRecord & {
  school_year_id: string;
  grade_level_id: string;
  adviser_teacher_id?: string;
};

export type Subject = SetupRecord & {
  code: string;
};

export type CurriculumItem = SetupRecord & {
  school_year_id: string;
  grade_level_id: string;
  subject_id: string;
};

export type Teacher = {
  id: string;
  school_id: string;
  user_id: string;
  employee_number: string;
  full_name: string;
};

export type Student = {
  id: string;
  school_id: string;
  user_id?: string;
  student_number: string;
  full_name: string;
  email: string;
  school_year_id: string;
  grade_level_id: string;
  section_id: string;
  status: "enrolled" | "archived";
};

export type GradingPeriod = SetupRecord & {
  school_year_id: string;
  sort_order: number;
  is_open: boolean;
};

export type TeacherAssignment = SetupRecord & {
  school_year_id: string;
  teacher_id: string;
  section_id: string;
  subject_id: string;
  curriculum_id: string;
};

export type StudentGrade = {
  id: string;
  school_id: string;
  student_id: string;
  school_year_id: string;
  grading_period_id: string;
  subject_id: string;
  teacher_assignment_id: string;
  teacher_id: string;
  grade: number;
  remarks?: string;
  status: "draft" | "submitted";
  updated_at: string;
};

export type GradeImportHistory = {
  id: string;
  school_id: string;
  teacher_id: string;
  teacher_assignment_id: string;
  grading_period_id: string;
  imported_count: number;
  created_at: string;
  status: "imported" | "rejected";
};

export type GradebookContext = {
  assignment: TeacherAssignment;
  schoolYear: SchoolYear;
  gradeLevel: GradeLevel;
  section: Section;
  subject: Subject;
  curriculum: CurriculumItem;
  teacher: Teacher;
};

export type CsvValidationRow = {
  rowNumber: number;
  student_id: string;
  student_number: string;
  student_name: string;
  subject_code: string;
  subject_name: string;
  grading_period: string;
  grade: string;
  errors: string[];
};

export type CsvValidationResult = {
  expectedHeaders: string[];
  rows: CsvValidationRow[];
  validRows: CsvValidationRow[];
  errors: string[];
  canImport: boolean;
};

export type StudentApplication = {
  id: string;
  school_id: string;
  student_name: string;
  email: string;
  grade_level_id: string;
  school_year_id?: string;
  section_id?: string;
  payment_plan_id?: string;
  discount_amount?: number;
  discount_reason?: string;
  status: StudentStatus;
  submitted_at: string;
};

export type PaymentPlanInstallment = {
  label: string;
  amount: number;
  due_date?: string;
};

export type PaymentPlan = {
  id: string;
  school_id: string;
  school_year_id: string;
  grade_level_id: string;
  name: string;
  plan_type: PaymentPlanType;
  total_amount: number;
  downpayment_amount?: number;
  installments: PaymentPlanInstallment[];
  notes?: string;
  status: "active" | "draft" | "archived";
};

export type SchoolPaymentSettings = {
  school_id: string;
  qr_code_data_url: string;
  instructions: string;
  account_name: string;
  payment_label: string;
  notes?: string;
  updated_at: string;
  updated_by_user_id: string;
};

export type PaymentRecord = {
  id: string;
  school_id: string;
  student_id: string;
  school_year_id: string;
  payment_plan_id: string;
  discount_amount?: number;
  discount_reason?: string;
  amount_due: number;
  amount_paid: number;
  status: PaymentStatus;
  updated_at: string;
};

export type PaymentProof = {
  id: string;
  school_id: string;
  payment_id: string;
  student_id: string;
  amount_paid: number;
  reference_number?: string;
  notes?: string;
  proof_data_url: string;
  proof_file_name: string;
  status: PaymentProofStatus;
  rejection_reason?: string;
  submitted_at: string;
  reviewed_at?: string;
  reviewed_by_user_id?: string;
};

export type PaymentDisplayRow = {
  payment: PaymentRecord;
  student?: Student;
  schoolYear?: SchoolYear;
  gradeLevel?: GradeLevel;
  section?: Section;
  paymentPlan?: PaymentPlan;
  proofs: PaymentProof[];
};

export type AuditLog = {
  id: string;
  school_id: string | null;
  actor_user_id: string;
  action: string;
  entity_type: string;
  entity_id: string;
  created_at: string;
  metadata?: Record<string, string>;
};
