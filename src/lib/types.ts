export type UserRole = "Student" | "Teacher" | "Admin" | "SuperAdmin";

export type StudentStatus =
  | "pending"
  | "for_review"
  | "accepted"
  | "enrolled"
  | "rejected"
  | "archived";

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

export type StudentApplication = {
  id: string;
  school_id: string;
  student_name: string;
  email: string;
  grade_level_id: string;
  status: StudentStatus;
  submitted_at: string;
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
