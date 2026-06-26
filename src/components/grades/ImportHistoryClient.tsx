"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getCurrentUser } from "@/lib/auth";
import { getAllImportHistory, getAssignmentContext, getTeacherForUser } from "@/lib/gradebook";
import { gradingPeriods } from "@/lib/mock-data";

export function ImportHistoryClient() {
  const user = getCurrentUser();
  const teacher = getTeacherForUser(user);
  const history = getAllImportHistory().filter((item) => item.teacher_id === teacher?.id);

  return (
    <div className="space-y-6">
      <PageHeader title="Grade Import History" description="CSV imports are recorded here after successful validation and save." />
      <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
        {history.length === 0 ? (
          <p className="p-5 text-sm text-slate-600">No grade imports have been recorded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Assignment</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Period</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Rows</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {history.map((item) => {
                  const context = getAssignmentContext(item.teacher_assignment_id);
                  const period = gradingPeriods.find((candidate) => candidate.id === item.grading_period_id);
                  return (
                    <tr key={item.id}>
                      <td className="px-4 py-3 text-sm font-semibold text-ink">{context?.assignment.name ?? item.teacher_assignment_id}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{period?.name ?? item.grading_period_id}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{item.imported_count}</td>
                      <td className="px-4 py-3 text-sm"><StatusBadge status={item.status} /></td>
                      <td className="px-4 py-3 text-sm text-slate-600">{item.created_at}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
