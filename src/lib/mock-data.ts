import type {
  AuditLog,
  CurriculumItem,
  GradeImportHistory,
  GradeLevel,
  GradingPeriod,
  School,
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
