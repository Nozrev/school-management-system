import type { AuditLog, School, SetupRecord, StudentApplication, User } from "./types";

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

export const schoolYears: SetupRecord[] = [
  { id: "sy-2026", school_id: "school-northfield", name: "2026-2027", status: "active", description: "Current school year" },
  { id: "sy-2027", school_id: "school-northfield", name: "2027-2028", status: "draft", description: "Prepared for rollover" }
];

export const gradeLevels: SetupRecord[] = [
  { id: "grade-7", school_id: "school-northfield", name: "Grade 7", status: "active" },
  { id: "grade-8", school_id: "school-northfield", name: "Grade 8", status: "active" }
];

export const sections: SetupRecord[] = [
  { id: "section-7a", school_id: "school-northfield", name: "Grade 7 - Sampaguita", status: "active", description: "Grade 7 advisory section" },
  { id: "section-8a", school_id: "school-northfield", name: "Grade 8 - Narra", status: "active", description: "Grade 8 advisory section" }
];

export const subjects: SetupRecord[] = [
  { id: "subject-math", school_id: "school-northfield", name: "Mathematics", status: "active" },
  { id: "subject-science", school_id: "school-northfield", name: "Science", status: "active" },
  { id: "subject-english", school_id: "school-northfield", name: "English", status: "active" }
];

export const curriculum: SetupRecord[] = [
  { id: "curriculum-g7-math", school_id: "school-northfield", name: "Grade 7 Mathematics", status: "active", description: "Links Grade 7 to Mathematics" },
  { id: "curriculum-g8-science", school_id: "school-northfield", name: "Grade 8 Science", status: "active", description: "Links Grade 8 to Science" }
];

export const gradingPeriods: SetupRecord[] = [
  { id: "period-q1", school_id: "school-northfield", name: "Quarter 1", status: "active" },
  { id: "period-q2", school_id: "school-northfield", name: "Quarter 2", status: "draft" }
];

export const teacherAssignments: SetupRecord[] = [
  { id: "assignment-cruz-math", school_id: "school-northfield", name: "Mina Cruz - Grade 7 Mathematics", status: "active", description: "Teacher, section, subject, and school year link" }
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
