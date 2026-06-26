import { RoleGate } from "@/components/dashboard/RoleGate";

export default function AdminSectionLayout({ children }: { children: React.ReactNode }) {
  return <RoleGate allowedRoles={["Admin", "SuperAdmin"]}>{children}</RoleGate>;
}
