"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, School } from "lucide-react";
import { clsx } from "clsx";
import { getNavigation } from "@/lib/navigation";
import { signOut } from "@/lib/auth";
import type { User } from "@/lib/types";
import { Button } from "@/components/ui/Button";

export function DashboardShell({ user, children }: { user: User; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const navigation = getNavigation(user.role);

  return (
    <div className="min-h-screen bg-slatepanel">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white px-4 py-5 lg:block">
        <Link href="/dashboard" className="flex items-center gap-3 rounded-md px-2 py-2 text-ink">
          <span className="flex size-10 items-center justify-center rounded-md bg-brand text-white">
            <School size={20} />
          </span>
          <span>
            <span className="block text-sm font-semibold">School Management</span>
            <span className="block text-xs text-slate-500">Phase 1 Foundation</span>
          </span>
        </Link>
        <nav className="mt-8 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium",
                  active ? "bg-blue-50 text-brand" : "text-slate-700 hover:bg-slate-100"
                )}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur md:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-ink">{user.name}</p>
              <p className="text-xs text-slate-500">{user.role}</p>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} className="shrink-0 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
                  {item.label}
                </Link>
              ))}
            </div>
            <Button
              variant="secondary"
              className="w-fit gap-2"
              onClick={() => {
                signOut();
                router.replace("/login");
              }}
            >
              <LogOut size={16} />
              Sign out
            </Button>
          </div>
        </header>
        <main className="px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}
