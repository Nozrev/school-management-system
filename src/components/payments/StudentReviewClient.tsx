"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getCurrentUser } from "@/lib/auth";
import { gradeLevels, schoolYears, sections, students } from "@/lib/mock-data";
import { getApplications, getPaymentDisplayRows, updateApplicationStatus } from "@/lib/payments";
import type { StudentStatus } from "@/lib/types";

const nextStatuses: StudentStatus[] = ["for_review", "accepted", "enrolled", "rejected", "archived"];

export function StudentReviewClient() {
  const user = getCurrentUser();
  const [applications, setApplications] = useState(() => getApplications());
  const [message, setMessage] = useState("");
  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    gradeLevelId: "all",
    sectionId: "all",
    schoolYearId: "all",
    paymentStatus: "all"
  });
  const paymentRows = getPaymentDisplayRows();
  const filteredApplications = useMemo(() => {
    const term = filters.search.trim().toLowerCase();

    return applications.filter((application) => {
      const student = students.find((item) => item.email === application.email);
      const payment = student ? paymentRows.find((row) => row.student?.id === student.id)?.payment : undefined;

      return (
        (!term || application.student_name.toLowerCase().includes(term) || application.email.toLowerCase().includes(term) || student?.student_number.toLowerCase().includes(term)) &&
        (filters.status === "all" || application.status === filters.status) &&
        (filters.gradeLevelId === "all" || application.grade_level_id === filters.gradeLevelId) &&
        (filters.sectionId === "all" || application.section_id === filters.sectionId || student?.section_id === filters.sectionId) &&
        (filters.schoolYearId === "all" || application.school_year_id === filters.schoolYearId || student?.school_year_id === filters.schoolYearId) &&
        (filters.paymentStatus === "all" || payment?.status === filters.paymentStatus)
      );
    });
  }, [applications, filters, paymentRows]);

  function move(applicationId: string, status: StudentStatus) {
    if (!user) {
      return;
    }

    const result = updateApplicationStatus({ user, applicationId, status });
    setMessage(result.message);
    setApplications(getApplications());
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Student Review" description="Approve, reject, or move accepted students to enrolled. Enrollment remains an admin action." />
      <section className="grid gap-4 rounded-md border border-slate-200 bg-white p-5 md:grid-cols-3 xl:grid-cols-6">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Search</span>
          <input value={filters.search} onChange={(event) => setFilters({ ...filters, search: event.target.value })} placeholder="Name, email, student no." className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
        </label>
        <Filter label="Enrollment status" value={filters.status} onChange={(value) => setFilters({ ...filters, status: value })} options={["pending", "for_review", "accepted", "enrolled", "rejected", "archived"].map((status) => ({ value: status, label: status }))} />
        <Filter label="Grade level" value={filters.gradeLevelId} onChange={(value) => setFilters({ ...filters, gradeLevelId: value })} options={gradeLevels.map((grade) => ({ value: grade.id, label: grade.name }))} />
        <Filter label="Section" value={filters.sectionId} onChange={(value) => setFilters({ ...filters, sectionId: value })} options={sections.map((section) => ({ value: section.id, label: section.name }))} />
        <Filter label="School year" value={filters.schoolYearId} onChange={(value) => setFilters({ ...filters, schoolYearId: value })} options={schoolYears.map((year) => ({ value: year.id, label: year.name }))} />
        <Filter label="Payment status" value={filters.paymentStatus} onChange={(value) => setFilters({ ...filters, paymentStatus: value })} options={["unpaid", "pending_verification", "partially_paid", "paid", "rejected"].map((status) => ({ value: status, label: status }))} />
      </section>
      {message ? <p className="rounded-md bg-slate-50 p-3 text-sm text-slate-700">{message}</p> : null}
      <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Student</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Email</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Submitted</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredApplications.map((application) => (
                <tr key={application.id}>
                  <td className="px-4 py-3 text-sm font-semibold text-ink">{application.student_name}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{application.email}</td>
                  <td className="px-4 py-3 text-sm"><StatusBadge status={application.status} /></td>
                  <td className="px-4 py-3 text-sm text-slate-600">{application.submitted_at}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex flex-wrap justify-end gap-2">
                      {nextStatuses.map((status) => (
                        <Button key={status} type="button" variant="ghost" onClick={() => move(application.id, status)}>
                          {status.replaceAll("_", " ")}
                        </Button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Filter({
  label,
  value,
  options,
  onChange
}: {
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
}) {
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
