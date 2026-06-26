"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import type { SetupRecord } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function SetupTable({
  title,
  description,
  records
}: {
  title: string;
  description: string;
  records: SetupRecord[];
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const filteredRecords = useMemo(() => {
    const term = search.trim().toLowerCase();

    return records.filter((record) => {
      return (!term || record.name.toLowerCase().includes(term) || record.description?.toLowerCase().includes(term)) && (status === "all" || record.status === status);
    });
  }, [records, search, status]);

  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
        actions={
          <Button className="gap-2">
            <Plus size={16} />
            Add
          </Button>
        }
      />
      <section className="grid gap-4 rounded-md border border-slate-200 bg-white p-4 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Search</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name or notes" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Status</span>
          <select value={status} onChange={(event) => setStatus(event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </label>
      </section>
      <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Name</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Notes</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((record) => (
                <tr key={record.id}>
                  <td className="px-4 py-3 text-sm font-medium text-ink">{record.name}</td>
                  <td className="px-4 py-3 text-sm"><StatusBadge status={record.status} /></td>
                  <td className="px-4 py-3 text-sm text-slate-600">{record.description ?? "Ready for CRUD wiring"}</td>
                  <td className="px-4 py-3 text-right text-sm">
                    <Button variant="ghost">Edit</Button>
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
