import { RoleGate } from "@/components/dashboard/RoleGate";

export default function StudentSectionLayout({ children }: { children: React.ReactNode }) {
  return <RoleGate allowedRoles={["Student"]}>{children}</RoleGate>;
}
