import type {
  AuditLog,
  CurriculumItem,
  GradeImportHistory,
  GradeLevel,
  GradingPeriod,
  PaymentPlan,
  PaymentProof,
  PaymentRecord,
  School,
  SchoolPaymentSettings,
  SchoolYear,
  Section,
  Student,
  StudentApplication,
  StudentGrade,
  Subject,
  Teacher,
  TeacherAssignment,
  User
} from "./types";

export const schools: School[] = [
  { id: "school-northfield", name: "Northfield Academy", code: "NFA", city: "Quezon City" }
];

export const mockUsers: User[] = [
  {
    id: "user-superadmin",
    school_id: null,
    name: "Sam Rivera",
    email: "superadmin@demo.test",
    role: "SuperAdmin"
  },
  {
    id: "user-admin",
    school_id: "school-northfield",
    name: "Ari Santos",
    email: "admin@demo.test",
    role: "Admin"
  },
  {
    id: "user-teacher",
    school_id: "school-northfield",
    name: "Mina Cruz",
    email: "teacher@demo.test",
    role: "Teacher"
  },
  {
    id: "user-student",
    school_id: "school-northfield",
    name: "Leo Garcia",
    email: "student@demo.test",
    role: "Student"
  }
];

export const schoolYears: SchoolYear[] = [
  { id: "sy-2026", school_id: "school-northfield", name: "2026-2027", status: "active", description: "Current school year", starts_on: "2026-06-01", ends_on: "2027-03-31" },
  { id: "sy-2027", school_id: "school-northfield", name: "2027-2028", status: "draft", description: "Prepared for rollover", starts_on: "2027-06-01", ends_on: "2028-03-31" }
];

export const gradeLevels: GradeLevel[] = [
  { id: "grade-7", school_id: "school-northfield", name: "Grade 7", status: "active", sort_order: 7 },
  { id: "grade-8", school_id: "school-northfield", name: "Grade 8", status: "active", sort_order: 8 }
];

export const sections: Section[] = [
  { id: "section-7a", school_id: "school-northfield", school_year_id: "sy-2026", grade_level_id: "grade-7", name: "Grade 7 - Sampaguita", status: "active", description: "Grade 7 advisory section", adviser_teacher_id: "teacher-cruz" },
  { id: "section-8a", school_id: "school-northfield", school_year_id: "sy-2026", grade_level_id: "grade-8", name: "Grade 8 - Narra", status: "active", description: "Grade 8 advisory section" }
];

export const subjects: Subject[] = [
  { id: "subject-math", school_id: "school-northfield", code: "MATH", name: "Mathematics", status: "active" },
  { id: "subject-science", school_id: "school-northfield", code: "SCI", name: "Science", status: "active" },
  { id: "subject-english", school_id: "school-northfield", code: "ENG", name: "English", status: "active" }
];

export const curriculum: CurriculumItem[] = [
  { id: "curriculum-g7-math", school_id: "school-northfield", school_year_id: "sy-2026", grade_level_id: "grade-7", subject_id: "subject-math", name: "Grade 7 Mathematics", status: "active", description: "Links Grade 7 to Mathematics" },
  { id: "curriculum-g7-english", school_id: "school-northfield", school_year_id: "sy-2026", grade_level_id: "grade-7", subject_id: "subject-english", name: "Grade 7 English", status: "active", description: "Links Grade 7 to English" },
  { id: "curriculum-g8-science", school_id: "school-northfield", school_year_id: "sy-2026", grade_level_id: "grade-8", subject_id: "subject-science", name: "Grade 8 Science", status: "active", description: "Links Grade 8 to Science" }
];

export const gradingPeriods: GradingPeriod[] = [
  { id: "period-q1", school_id: "school-northfield", school_year_id: "sy-2026", name: "Quarter 1", status: "active", sort_order: 1, is_open: true },
  { id: "period-q2", school_id: "school-northfield", school_year_id: "sy-2026", name: "Quarter 2", status: "draft", sort_order: 2, is_open: false }
];

export const teachers: Teacher[] = [
  {
    id: "teacher-cruz",
    school_id: "school-northfield",
    user_id: "user-teacher",
    employee_number: "T-2026-001",
    full_name: "Mina Cruz"
  }
];

export const teacherAssignments: TeacherAssignment[] = [
  {
    id: "assignment-cruz-math-7a",
    school_id: "school-northfield",
    school_year_id: "sy-2026",
    teacher_id: "teacher-cruz",
    section_id: "section-7a",
    subject_id: "subject-math",
    curriculum_id: "curriculum-g7-math",
    name: "Mina Cruz - Grade 7 Sampaguita Mathematics",
    status: "active",
    description: "Authorized for Grade 7 Sampaguita Mathematics"
  },
  {
    id: "assignment-cruz-english-7a",
    school_id: "school-northfield",
    school_year_id: "sy-2026",
    teacher_id: "teacher-cruz",
    section_id: "section-7a",
    subject_id: "subject-english",
    curriculum_id: "curriculum-g7-english",
    name: "Mina Cruz - Grade 7 Sampaguita English",
    status: "active",
    description: "Second assigned subject used to prove curriculum-driven subject selection"
  }
];

export const students: Student[] = [
  {
    id: "stu-001",
    school_id: "school-northfield",
    user_id: "user-student",
    student_number: "2026-0001",
    full_name: "Leo Garcia",
    email: "student@demo.test",
    school_year_id: "sy-2026",
    grade_level_id: "grade-7",
    section_id: "section-7a",
    status: "enrolled"
  },
  {
    id: "stu-002",
    school_id: "school-northfield",
    student_number: "2026-0002",
    full_name: "Juan Dela Cruz",
    email: "juan.delacruz@example.test",
    school_year_id: "sy-2026",
    grade_level_id: "grade-7",
    section_id: "section-7a",
    status: "enrolled"
  },
  {
    id: "stu-003",
    school_id: "school-northfield",
    student_number: "2026-0003",
    full_name: "Ana Reyes",
    email: "ana.reyes@example.test",
    school_year_id: "sy-2026",
    grade_level_id: "grade-7",
    section_id: "section-7a",
    status: "enrolled"
  },
  {
    id: "stu-004",
    school_id: "school-northfield",
    student_number: "2026-0101",
    full_name: "Maya Santos",
    email: "maya.santos@example.test",
    school_year_id: "sy-2026",
    grade_level_id: "grade-8",
    section_id: "section-8a",
    status: "enrolled"
  }
];

export const studentGrades: StudentGrade[] = [
  {
    id: "grade-stu-001-math-q1",
    school_id: "school-northfield",
    student_id: "stu-001",
    school_year_id: "sy-2026",
    grading_period_id: "period-q1",
    subject_id: "subject-math",
    teacher_assignment_id: "assignment-cruz-math-7a",
    teacher_id: "teacher-cruz",
    grade: 91,
    remarks: "Submitted",
    status: "submitted",
    updated_at: "2026-06-25T10:00:00Z"
  },
  {
    id: "grade-stu-002-math-q1",
    school_id: "school-northfield",
    student_id: "stu-002",
    school_year_id: "sy-2026",
    grading_period_id: "period-q1",
    subject_id: "subject-math",
    teacher_assignment_id: "assignment-cruz-math-7a",
    teacher_id: "teacher-cruz",
    grade: 88,
    remarks: "Submitted",
    status: "submitted",
    updated_at: "2026-06-25T10:05:00Z"
  }
];

export const gradeImportHistory: GradeImportHistory[] = [
  {
    id: "import-001",
    school_id: "school-northfield",
    teacher_id: "teacher-cruz",
    teacher_assignment_id: "assignment-cruz-math-7a",
    grading_period_id: "period-q1",
    imported_count: 2,
    created_at: "2026-06-25T10:10:00Z",
    status: "imported"
  }
];

export const schoolPaymentSettings: SchoolPaymentSettings[] = [
  {
    school_id: "school-northfield",
    qr_code_data_url:
      "data:image/svg+xml;utf8,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='240'%20height='240'%20viewBox='0%200%20240%20240'%3E%3Crect%20width='240'%20height='240'%20fill='white'/%3E%3Crect%20x='24'%20y='24'%20width='56'%20height='56'%20fill='%2317212b'/%3E%3Crect%20x='160'%20y='24'%20width='56'%20height='56'%20fill='%2317212b'/%3E%3Crect%20x='24'%20y='160'%20width='56'%20height='56'%20fill='%2317212b'/%3E%3Crect%20x='98'%20y='98'%20width='18'%20height='18'%20fill='%232563eb'/%3E%3Crect%20x='124'%20y='98'%20width='18'%20height='18'%20fill='%2317212b'/%3E%3Crect%20x='98'%20y='124'%20width='18'%20height='18'%20fill='%2317212b'/%3E%3Crect%20x='150'%20y='124'%20width='18'%20height='18'%20fill='%232563eb'/%3E%3Crect%20x='124'%20y='150'%20width='18'%20height='18'%20fill='%2317212b'/%3E%3Crect%20x='176'%20y='176'%20width='16'%20height='16'%20fill='%232563eb'/%3E%3C/svg%3E",
    instructions: "Scan the school QR code, pay the amount due, then upload a screenshot for admin review.",
    account_name: "Northfield Academy Finance Office",
    payment_label: "GCash / Maya / Bank Transfer",
    notes: "Use the student number as the transfer note when possible.",
    updated_at: "2026-06-25T09:00:00Z",
    updated_by_user_id: "user-admin"
  }
];

export const paymentPlans: PaymentPlan[] = [
  {
    id: "plan-g7-full-2026",
    school_id: "school-northfield",
    school_year_id: "sy-2026",
    grade_level_id: "grade-7",
    name: "Grade 7 Full Payment",
    plan_type: "full",
    total_amount: 15000,
    downpayment_amount: 15000,
    installments: [{ label: "Full payment", amount: 15000, due_date: "2026-06-30" }],
    notes: "One-time payment for Grade 7 students.",
    status: "active"
  },
  {
    id: "plan-g7-quarterly-2026",
    school_id: "school-northfield",
    school_year_id: "sy-2026",
    grade_level_id: "grade-7",
    name: "Grade 7 Quarterly",
    plan_type: "quarterly",
    total_amount: 16000,
    downpayment_amount: 4000,
    installments: [
      { label: "Quarter 1", amount: 4000, due_date: "2026-06-30" },
      { label: "Quarter 2", amount: 4000, due_date: "2026-09-30" },
      { label: "Quarter 3", amount: 4000, due_date: "2026-12-15" },
      { label: "Quarter 4", amount: 4000, due_date: "2027-03-15" }
    ],
    notes: "Quarterly plan includes processing fee.",
    status: "active"
  },
  {
    id: "plan-g8-full-2026",
    school_id: "school-northfield",
    school_year_id: "sy-2026",
    grade_level_id: "grade-8",
    name: "Grade 8 Full Payment",
    plan_type: "full",
    total_amount: 17000,
    downpayment_amount: 17000,
    installments: [{ label: "Full payment", amount: 17000, due_date: "2026-06-30" }],
    notes: "One-time payment for Grade 8 students.",
    status: "active"
  }
];

export const payments: PaymentRecord[] = [
  {
    id: "payment-stu-001-sy-2026",
    school_id: "school-northfield",
    student_id: "stu-001",
    school_year_id: "sy-2026",
    payment_plan_id: "plan-g7-full-2026",
    amount_due: 0,
    amount_paid: 0,
    status: "unpaid",
    updated_at: "2026-06-25T09:00:00Z"
  },
  {
    id: "payment-stu-002-sy-2026",
    school_id: "school-northfield",
    student_id: "stu-002",
    school_year_id: "sy-2026",
    payment_plan_id: "plan-g7-quarterly-2026",
    discount_amount: 1000,
    discount_reason: "Early enrollment discount",
    amount_due: 0,
    amount_paid: 5000,
    status: "partially_paid",
    updated_at: "2026-06-25T09:15:00Z"
  }
];

export const paymentProofs: PaymentProof[] = [
  {
    id: "proof-stu-002-001",
    school_id: "school-northfield",
    payment_id: "payment-stu-002-sy-2026",
    student_id: "stu-002",
    amount_paid: 5000,
    reference_number: "MOCK-5000",
    notes: "Partial payment seed proof.",
    proof_data_url:
      "data:image/svg+xml;utf8,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='480'%20height='300'%20viewBox='0%200%20480%20300'%3E%3Crect%20width='480'%20height='300'%20fill='%23f8fafc'/%3E%3Crect%20x='32'%20y='32'%20width='416'%20height='236'%20rx='8'%20fill='white'%20stroke='%23cbd5e1'/%3E%3Ctext%20x='56'%20y='82'%20font-family='Arial'%20font-size='22'%20font-weight='700'%20fill='%2317212b'%3EPayment%20Proof%3C/text%3E%3Ctext%20x='56'%20y='130'%20font-family='Arial'%20font-size='18'%20fill='%23334155'%3EAmount:%20PHP%205,000%3C/text%3E%3Ctext%20x='56'%20y='170'%20font-family='Arial'%20font-size='18'%20fill='%23334155'%3EReference:%20MOCK-5000%3C/text%3E%3Ctext%20x='56'%20y='220'%20font-family='Arial'%20font-size='14'%20fill='%2364758b'%3ESeeded%20mock%20proof%3C/text%3E%3C/svg%3E",
    proof_file_name: "seed-proof.svg",
    status: "approved",
    submitted_at: "2026-06-25T09:10:00Z",
    reviewed_at: "2026-06-25T09:15:00Z",
    reviewed_by_user_id: "user-admin"
  }
];

export const studentApplications: StudentApplication[] = [
  {
    id: "application-001",
    school_id: "school-northfield",
    student_name: "Nico Reyes",
    email: "nico.reyes@example.test",
    grade_level_id: "grade-7",
    status: "pending",
    submitted_at: "2026-06-20"
  },
  {
    id: "application-002",
    school_id: "school-northfield",
    student_name: "Iya Lim",
    email: "iya.lim@example.test",
    grade_level_id: "grade-8",
    status: "for_review",
    submitted_at: "2026-06-21"
  }
];

export const auditLogs: AuditLog[] = [
  {
    id: "audit-001",
    school_id: "school-northfield",
    actor_user_id: "user-admin",
    action: "student_application.review_opened",
    entity_type: "student_application",
    entity_id: "application-002",
    created_at: "2026-06-22T08:30:00Z",
    metadata: { status: "for_review" }
  }
];
