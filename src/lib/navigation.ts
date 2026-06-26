import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LibraryBig,
  ListChecks,
  ScrollText,
  ShieldCheck,
  UserCheck,
  Users
} from "lucide-react";
import type { UserRole } from "./types";

export const setupLinks = [
  { href: "/dashboard/admin/setup/school-years", label: "School Years", icon: CalendarDays },
  { href: "/dashboard/admin/setup/grade-levels", label: "Grade Levels", icon: GraduationCap },
  { href: "/dashboard/admin/setup/sections", label: "Sections", icon: Users },
  { href: "/dashboard/admin/setup/subjects", label: "Subjects", icon: BookOpen },
  { href: "/dashboard/admin/setup/curriculum", label: "Curriculum", icon: LibraryBig },
  { href: "/dashboard/admin/setup/grading-periods", label: "Grading Periods", icon: ClipboardCheck },
  { href: "/dashboard/admin/setup/teacher-assignments", label: "Teacher Assignments", icon: UserCheck }
];

export function getNavigation(role: UserRole) {
  const base = [{ href: "/dashboard", label: "Dashboard", icon: LayoutDashboard }];

  if (role === "Admin") {
    return [
      ...base,
      ...setupLinks,
      { href: "/dashboard/admin/students/review", label: "Student Review", icon: ListChecks },
      { href: "/dashboard/admin/audit-logs", label: "Audit Logs", icon: ScrollText }
    ];
  }

  if (role === "SuperAdmin") {
    return [
      ...base,
      { href: "/dashboard/superadmin", label: "Schools", icon: ShieldCheck },
      { href: "/dashboard/admin/audit-logs", label: "Audit Logs", icon: ScrollText }
    ];
  }

  if (role === "Teacher") {
    return [
      ...base,
      { href: "/dashboard/teacher", label: "Assignments", icon: FileText }
    ];
  }

  return [
    ...base,
    { href: "/dashboard/student", label: "Student Home", icon: GraduationCap }
  ];
}
