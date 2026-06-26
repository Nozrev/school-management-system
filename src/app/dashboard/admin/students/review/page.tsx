import { studentApplications } from "@/lib/mock-data";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/Button";

export default function StudentReviewPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Student Review" description="Review applications and move them through the registration statuses when persistence is connected." />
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
              {studentApplications.map((application) => (
                <tr key={application.id}>
                  <td className="px-4 py-3 text-sm font-semibold text-ink">{application.student_name}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{application.email}</td>
                  <td className="px-4 py-3 text-sm"><StatusBadge status={application.status} /></td>
                  <td className="px-4 py-3 text-sm text-slate-600">{application.submitted_at}</td>
                  <td className="px-4 py-3 text-right"><Button variant="ghost">Review</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
