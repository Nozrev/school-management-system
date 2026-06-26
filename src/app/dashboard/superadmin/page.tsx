import { schools } from "@/lib/mock-data";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";

export default function SuperAdminDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="SuperAdmin Dashboard" description="Platform-level school management scaffold for future multi-school operations." />
      <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">School</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Code</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">City</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody>
            {schools.map((school) => (
              <tr key={school.id}>
                <td className="px-4 py-3 text-sm font-semibold text-ink">{school.name}</td>
                <td className="px-4 py-3 text-sm text-slate-600">{school.code}</td>
                <td className="px-4 py-3 text-sm text-slate-600">{school.city}</td>
                <td className="px-4 py-3 text-sm"><StatusBadge status="active" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
