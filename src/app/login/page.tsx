"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";
import { getDashboardPath, signInWithMockUser } from "@/lib/auth";
import { mockUsers } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@demo.test");
  const [error, setError] = useState("");

  return (
    <main className="flex min-h-screen items-center justify-center bg-slatepanel px-4 py-10">
      <section className="w-full max-w-md rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <p className="text-sm font-semibold uppercase text-brand">School Management System</p>
          <h1 className="mt-2 text-2xl font-semibold text-ink">Sign in</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">Use one of the seeded Phase 1 accounts. Password validation is reserved for the real auth provider.</p>
        </div>
        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            const user = signInWithMockUser(email);

            if (!user) {
              setError("No seeded user found for that email.");
              return;
            }

            router.replace(getDashboardPath(user.role));
          }}
        >
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Email</span>
            <select
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand focus:ring-2"
            >
              {mockUsers.map((user) => (
                <option key={user.id} value={user.email}>
                  {user.email} - {user.role}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Password</span>
            <input
              type="password"
              placeholder="Any value for now"
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2"
            />
          </label>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <Button type="submit" className="w-full gap-2">
            <LogIn size={16} />
            Continue
          </Button>
        </form>
        <div className="mt-5 rounded-md bg-slate-50 p-3 text-xs leading-5 text-slate-600">
          Student registration is available at <a className="font-semibold text-brand" href="/register/student">/register/student</a>.
        </div>
      </section>
    </main>
  );
}
