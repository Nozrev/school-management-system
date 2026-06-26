import { RoleGate } from "@/components/dashboard/RoleGate";

export default function TeacherSectionLayout({ children }: { children: React.ReactNode }) {
  return <RoleGate allowedRoles={["Teacher"]}>{children}</RoleGate>;
}
