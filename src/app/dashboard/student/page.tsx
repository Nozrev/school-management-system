import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/dashboard/StatCard";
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
    </div>
  );
}
