"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { gradeLevels, schoolYears, sections, students } from "@/lib/mock-data";
import { getPaymentDisplayRows } from "@/lib/payments";

export function StudentsDirectoryClient() {
  const [filters, setFilters] = useState({
    search: "",
    gradeLevelId: "all",
    sectionId: "all",
    enrollmentStatus: "all",
    paymentStatus: "all"
  });
  const paymentRows = getPaymentDisplayRows();
  const rows = useMemo(() => {
    const term = filters.search.trim().toLowerCase();

    return students.filter((student) => {
      const payment = paymentRows.find((row) => row.student?.id === student.id)?.payment;
      return (
        (!term || student.full_name.toLowerCase().includes(term) || student.student_number.toLowerCase().includes(term) || student.email.toLowerCase().includes(term)) &&
        (filters.gradeLevelId === "all" || student.grade_level_id === filters.gradeLevelId) &&
        (filters.sectionId === "all" || student.section_id === filters.sectionId) &&
        (filters.enrollmentStatus === "all" || student.status === filters.enrollmentStatus) &&
        (filters.paymentStatus === "all" || payment?.status === filters.paymentStatus)
      );
    });
  }, [filters, paymentRows]);

  return (
    <div className="space-y-6">
      <PageHeader title="Students" description="Search enrolled students by grade level, section, enrollment status, and payment status." />
      <section className="grid gap-4 rounded-md border border-slate-200 bg-white p-5 md:grid-cols-5">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Search</span>
          <input value={filters.search} onChange={(event) => setFilters({ ...filters, search: event.target.value })} placeholder="Name, student no., email" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
        </label>
        <Filter label="Grade level" value={filters.gradeLevelId} onChange={(value) => setFilters({ ...filters, gradeLevelId: value })} options={gradeLevels.map((grade) => ({ value: grade.id, label: grade.name }))} />
        <Filter label="Section" value={filters.sectionId} onChange={(value) => setFilters({ ...filters, sectionId: value })} options={sections.map((section) => ({ value: section.id, label: section.name }))} />
        <Filter label="Enrollment" value={filters.enrollmentStatus} onChange={(value) => setFilters({ ...filters, enrollmentStatus: value })} options={["enrolled", "archived"].map((status) => ({ value: status, label: status }))} />
        <Filter label="Payment" value={filters.paymentStatus} onChange={(value) => setFilters({ ...filters, paymentStatus: value })} options={["unpaid", "pending_verification", "partially_paid", "paid", "rejected"].map((status) => ({ value: status, label: status }))} />
      </section>
      <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Student</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Grade / Section</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">School year</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Enrollment</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((student) => {
                const payment = paymentRows.find((row) => row.student?.id === student.id)?.payment;
                return (
                  <tr key={student.id}>
                    <td className="px-4 py-3 text-sm">
                      <span className="font-semibold text-ink">{student.full_name}</span>
                      <span className="block text-xs text-slate-500">{student.student_number} / {student.email}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">{gradeLevels.find((grade) => grade.id === student.grade_level_id)?.name} / {sections.find((section) => section.id === student.section_id)?.name}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{schoolYears.find((year) => year.id === student.school_year_id)?.name}</td>
                    <td className="px-4 py-3 text-sm"><StatusBadge status={student.status} /></td>
                    <td className="px-4 py-3 text-sm">{payment ? <StatusBadge status={payment.status} /> : "No payment record"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Filter({ label, value, options, onChange }: { label: string; value: string; options: Array<{ value: string; label: string }>; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
        <option value="all">All</option>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label.replaceAll("_", " ")}</option>)}
      </select>
    </label>
  );
}
