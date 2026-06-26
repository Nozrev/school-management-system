"use client";

import Link from "next/link";
import { StatCard } from "@/components/dashboard/StatCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { gradingPeriods } from "@/lib/mock-data";
import { getCurrentUser } from "@/lib/auth";
import { getStudentEnrollmentSummary } from "@/lib/payments";

export default function StudentDashboardPage() {
  const summary = getStudentEnrollmentSummary(getCurrentUser());

  return (
    <div className="space-y-6">
      <PageHeader title="Student Dashboard" description="Student-facing records will show enrollment, grades, and payment status once real data is connected." />
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Enrollment" value={summary?.enrollmentStatus ?? "Seeded"} helper="Mock profile is available" />
        <StatCard label="Grading periods" value={String(gradingPeriods.length)} helper="Configured by admin" />
        <StatCard label="Payments" value={summary?.paymentStatus ?? "Prepared"} helper="Payment workflow is ready" />
      </div>
      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/student/grades" className="inline-flex rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
          View my grades
        </Link>
        <Link href="/dashboard/student/payments" className="inline-flex rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-slate-50">
          View payments
        </Link>
      </div>
    </div>
  );
}
