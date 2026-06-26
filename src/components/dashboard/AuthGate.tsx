"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getCurrentUser } from "@/lib/auth";
import type { User } from "@/lib/types";

export function AuthGate({ children }: { children: (user: User) => React.ReactNode }) {
  const router = useRouter();
  const [user] = useState<User | null>(() => getCurrentUser());

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [router, user]);

  if (!user) {
    return <div className="flex min-h-screen items-center justify-center text-sm text-slate-600">Checking access...</div>;
  }

  return <>{children(user)}</>;
}
