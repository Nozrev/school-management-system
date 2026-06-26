import { auditLogs } from "@/lib/mock-data";
import { describeAuditAction } from "@/lib/audit";
import { PageHeader } from "@/components/ui/PageHeader";

export default function AuditLogsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Audit Logs" description="Sensitive future actions should call the audit helper before or after the data mutation, depending on the operation." />
      <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Action</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Entity</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Actor</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td className="px-4 py-3 text-sm font-semibold text-ink">{describeAuditAction(log.action)}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{log.entity_type} / {log.entity_id}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{log.actor_user_id}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{log.created_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
