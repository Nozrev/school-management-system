"use client";

import { useState } from "react";
import Link from "next/link";
import { Send } from "lucide-react";
import { gradeLevels } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";

export default function StudentRegistrationPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-h-screen bg-slatepanel px-4 py-10">
      <section className="mx-auto max-w-2xl rounded-md border border-slate-200 bg-white p-6">
        <div>
          <p className="text-sm font-semibold uppercase text-brand">Student Registration</p>
          <h1 className="mt-2 text-2xl font-semibold text-ink">Submit an application</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">Applications start as pending and can move through for_review, accepted, enrolled, rejected, or archived.</p>
        </div>
        {submitted ? (
          <div className="mt-6 rounded-md bg-emerald-50 p-4 text-sm text-emerald-800">
            Application captured in the Phase 1 mock flow. Admin review wiring is ready for the real data layer.
          </div>
        ) : (
          <form
            className="mt-6 grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Student name</span>
              <input className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2" required />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Email</span>
              <input type="email" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2" required />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Applying for grade level</span>
              <select className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand focus:ring-2">
                {gradeLevels.map((gradeLevel) => (
                  <option key={gradeLevel.id}>{gradeLevel.name}</option>
                ))}
              </select>
            </label>
            <Button className="w-fit gap-2">
              <Send size={16} />
              Submit application
            </Button>
          </form>
        )}
        <Link href="/login" className="mt-6 inline-block text-sm font-semibold text-brand">Back to login</Link>
      </section>
    </main>
  );
}
