"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getCurrentUser, getDashboardPath } from "@/lib/auth";
import type { UserRole } from "@/lib/types";

export function RoleGate({
  allowedRoles,
  children
}: {
  allowedRoles: UserRole[];
  children: React.ReactNode;
}) {
  const router = useRouter();
  const user = getCurrentUser();
  const isAllowed = user ? user.role === "SuperAdmin" || allowedRoles.includes(user.role) : false;

  useEffect(() => {
    if (!user) {
      router.replace("/login");
      return;
    }

    if (!isAllowed) {
      router.replace(getDashboardPath(user.role));
    }
  }, [isAllowed, router, user]);

  if (!user || !isAllowed) {
    return <div className="text-sm text-slate-600">Redirecting to the correct dashboard...</div>;
  }

  return <>{children}</>;
}
