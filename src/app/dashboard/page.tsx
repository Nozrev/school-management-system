"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getCurrentUser, getDashboardPath } from "@/lib/auth";

export default function DashboardIndexPage() {
  const router = useRouter();

  useEffect(() => {
    const user = getCurrentUser();
    router.replace(user ? getDashboardPath(user.role) : "/login");
  }, [router]);

  return <div className="text-sm text-slate-600">Opening your dashboard...</div>;
}
