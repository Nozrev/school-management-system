import Link from "next/link";
import { StatCard } from "@/components/dashboard/StatCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { gradingPeriods } from "@/lib/mock-data";

export default function StudentDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Student Dashboard" description="Student-facing records will show enrollment, grades, and payment status once real data is connected." />
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Enrollment" value="Seeded" helper="Mock profile is available" />
        <StatCard label="Grading periods" value={String(gradingPeriods.length)} helper="Configured by admin" />
        <StatCard label="Payments" value="Prepared" helper="Schema is ready for billing records" />
      </div>
      <Link href="/dashboard/student/grades" className="inline-flex rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
        View my grades
      </Link>
    </div>
  );
}
