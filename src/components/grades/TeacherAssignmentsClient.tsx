"use client";

import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getCurrentUser } from "@/lib/auth";
import { getAssignmentContext, getTeacherAssignments } from "@/lib/gradebook";

export function TeacherAssignmentsClient() {
  const user = getCurrentUser();
  const assignments = getTeacherAssignments(user);

  return (
    <div className="space-y-6">
      <PageHeader title="Assigned Classes" description="Your grade entry options come only from active teacher assignments and their curriculum links." />
      <div className="rounded-md border border-slate-200 bg-white">
        {assignments.length === 0 ? (
          <p className="p-5 text-sm text-slate-600">No active assignments are available for this teacher.</p>
        ) : (
          assignments.map((assignment) => {
            const context = getAssignmentContext(assignment.id);
            return (
              <div key={assignment.id} className="flex flex-col gap-3 border-b border-slate-100 p-5 last:border-b-0 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-semibold text-ink">{context?.section.name}</p>
                  <p className="text-sm text-slate-600">{context?.subject.code} - {context?.subject.name}</p>
                  <p className="text-sm text-slate-600">{context?.gradeLevel.name} / {context?.schoolYear.name}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusBadge status={assignment.status} />
                  <Link href="/dashboard/teacher/grades" className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
                    Encode grades
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
