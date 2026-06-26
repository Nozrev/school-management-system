import Link from "next/link";
import { schoolYears, studentApplications, subjects, teacherAssignments } from "@/lib/mock-data";
import { StatCard } from "@/components/dashboard/StatCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { setupLinks } from "@/lib/navigation";

export default function AdminDashboardPage() {
  const activeSchoolYear = schoolYears.find((schoolYear) => schoolYear.status === "active");

  return (
    <div className="space-y-6">
      <PageHeader title="Admin Dashboard" description={`Manage setup, students, grades, payments, and audit trail. Active school year: ${activeSchoolYear?.name ?? "Not set"}.`} />
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="School years" value={String(schoolYears.length)} helper="Active and draft records" />
        <StatCard label="Subjects" value={String(subjects.length)} helper="Stored independently from students" />
        <StatCard label="Teacher assignments" value={String(teacherAssignments.length)} helper="Ready for CRUD wiring" />
        <StatCard label="Applications" value={String(studentApplications.length)} helper="Pending review queue" />
      </div>
      <section className="rounded-md border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-ink">Setup</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          <Link href="/dashboard/admin/grades" className="rounded-md border border-slate-200 p-4 text-sm font-semibold text-slate-700 hover:border-brand hover:text-brand">
            Grade Records
          </Link>
          <Link href="/dashboard/admin/payments" className="rounded-md border border-slate-200 p-4 text-sm font-semibold text-slate-700 hover:border-brand hover:text-brand">
            Payment Review
          </Link>
          <Link href="/dashboard/admin/payment-plans" className="rounded-md border border-slate-200 p-4 text-sm font-semibold text-slate-700 hover:border-brand hover:text-brand">
            Tuition Setup
          </Link>
          <Link href="/dashboard/admin/payment-settings" className="rounded-md border border-slate-200 p-4 text-sm font-semibold text-slate-700 hover:border-brand hover:text-brand">
            Payment QR
          </Link>
          <Link href="/dashboard/admin/students" className="rounded-md border border-slate-200 p-4 text-sm font-semibold text-slate-700 hover:border-brand hover:text-brand">
            Students
          </Link>
          {setupLinks.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-md border border-slate-200 p-4 text-sm font-semibold text-slate-700 hover:border-brand hover:text-brand">
              {link.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
