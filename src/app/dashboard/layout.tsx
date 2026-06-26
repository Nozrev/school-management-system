"use client";

import { AuthGate } from "@/components/dashboard/AuthGate";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <AuthGate>{(user) => <DashboardShell user={user}>{children}</DashboardShell>}</AuthGate>;
}
