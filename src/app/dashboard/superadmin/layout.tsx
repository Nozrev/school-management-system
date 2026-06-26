import { RoleGate } from "@/components/dashboard/RoleGate";

export default function SuperAdminSectionLayout({ children }: { children: React.ReactNode }) {
  return <RoleGate allowedRoles={["SuperAdmin"]}>{children}</RoleGate>;
}
