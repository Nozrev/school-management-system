"use client";

import { useMemo, useState } from "react";
import { describeAuditAction } from "@/lib/audit";
import { getStoredAuditLogs } from "@/lib/gradebook";
import { auditLogs, mockUsers } from "@/lib/mock-data";
import { PageHeader } from "@/components/ui/PageHeader";

export function AuditLogsClient() {
  const logs = useMemo(() => [...getStoredAuditLogs(), ...auditLogs], []);
  const [filters, setFilters] = useState({ actor: "all", module: "all", from: "", to: "" });
  const modules = Array.from(new Set(logs.map((log) => log.action.split(".")[0])));
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const created = new Date(log.created_at).getTime();
      const from = filters.from ? new Date(filters.from).getTime() : undefined;
      const to = filters.to ? new Date(filters.to).getTime() + 86_400_000 : undefined;

      return (
        (filters.actor === "all" || log.actor_user_id === filters.actor) &&
        (filters.module === "all" || log.action.startsWith(`${filters.module}.`)) &&
        (!from || created >= from) &&
        (!to || created <= to)
      );
    });
  }, [filters, logs]);

  return (
    <div className="space-y-6">
      <PageHeader title="Audit Logs" description="Grade create/update and successful CSV import actions are logged through the audit helper." />
      <section className="grid gap-4 rounded-md border border-slate-200 bg-white p-5 md:grid-cols-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">User</span>
          <select value={filters.actor} onChange={(event) => setFilters({ ...filters, actor: event.target.value })} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
            <option value="all">All</option>
            {mockUsers.map((user) => <option key={user.id} value={user.id}>{user.name} - {user.role}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Module</span>
          <select value={filters.module} onChange={(event) => setFilters({ ...filters, module: event.target.value })} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
            <option value="all">All</option>
            {modules.map((moduleName) => <option key={moduleName} value={moduleName}>{moduleName.replaceAll("_", " ")}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">From</span>
          <input type="date" value={filters.from} onChange={(event) => setFilters({ ...filters, from: event.target.value })} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">To</span>
          <input type="date" value={filters.to} onChange={(event) => setFilters({ ...filters, to: event.target.value })} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
        </label>
      </section>
      <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
        {filteredLogs.length === 0 ? (
          <p className="p-5 text-sm text-slate-600">No audit logs have been recorded yet.</p>
        ) : (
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
                {filteredLogs.map((log) => (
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
        )}
      </div>
    </div>
  );
}
