"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getCurrentUser } from "@/lib/auth";
import { getGradeDisplayRows, getGradesForStudent } from "@/lib/gradebook";
import { gradingPeriods, schoolYears } from "@/lib/mock-data";

export function StudentGradesClient() {
  const user = getCurrentUser();
  const [schoolYearId, setSchoolYearId] = useState("all");
  const [gradingPeriodId, setGradingPeriodId] = useState("all");
  const rows = useMemo(() => {
    return getGradeDisplayRows(getGradesForStudent(user)).filter((row) => {
      return (schoolYearId === "all" || row.grade.school_year_id === schoolYearId) && (gradingPeriodId === "all" || row.grade.grading_period_id === gradingPeriodId);
    });
  }, [gradingPeriodId, schoolYearId, user]);

  return (
    <div className="space-y-6">
      <PageHeader title="My Grades" description="Students can view only grades linked to their own student profile." />
      <section className="grid gap-4 rounded-md border border-slate-200 bg-white p-5 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">School year</span>
          <select value={schoolYearId} onChange={(event) => setSchoolYearId(event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
            <option value="all">All school years</option>
            {schoolYears.map((schoolYear) => <option key={schoolYear.id} value={schoolYear.id}>{schoolYear.name}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Grading period</span>
          <select value={gradingPeriodId} onChange={(event) => setGradingPeriodId(event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
            <option value="all">All grading periods</option>
            {gradingPeriods.map((period) => <option key={period.id} value={period.id}>{period.name}</option>)}
          </select>
        </label>
      </section>
      <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
        {rows.length === 0 ? (
          <p className="p-5 text-sm text-slate-600">No grades match the selected filters.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Subject</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Period</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Grade</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Remarks</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr key={row.grade.id}>
                    <td className="px-4 py-3 text-sm font-semibold text-ink">{row.subject?.code} - {row.subject?.name}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{row.period?.name}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{row.grade.grade}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{row.grade.remarks ?? "None"}</td>
                    <td className="px-4 py-3 text-sm"><StatusBadge status={row.grade.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
