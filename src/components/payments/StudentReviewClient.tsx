"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getCurrentUser } from "@/lib/auth";
import { getApplications, updateApplicationStatus } from "@/lib/payments";
import type { StudentStatus } from "@/lib/types";

const nextStatuses: StudentStatus[] = ["for_review", "accepted", "enrolled", "rejected", "archived"];

export function StudentReviewClient() {
  const user = getCurrentUser();
  const [applications, setApplications] = useState(() => getApplications());
  const [message, setMessage] = useState("");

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
              {applications.map((application) => (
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
