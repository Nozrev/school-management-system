"use client";

import { useMemo, useState } from "react";
import { Plus, Save, X } from "lucide-react";
import type { SetupRecord } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getCurrentUser } from "@/lib/auth";

type SetupField = {
  key: string;
  label: string;
  type?: "text" | "number" | "date" | "checkbox" | "select";
  options?: Array<{ value: string; label: string }>;
  defaultValue?: string | number | boolean;
};

export function SetupTable({
  title,
  description,
  records,
  storageKey,
  fields = []
}: {
  title: string;
  description: string;
  records: SetupRecord[];
  storageKey: string;
  fields?: SetupField[];
}) {
  const user = getCurrentUser();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [rows, setRows] = useState<SetupRecord[]>(() => readRows(storageKey, records));
  const [editing, setEditing] = useState<SetupRecord | null>(null);
  const [message, setMessage] = useState("");
  const filteredRecords = useMemo(() => {
    const term = search.trim().toLowerCase();

    return rows.filter((record) => {
      return (!term || record.name.toLowerCase().includes(term) || record.description?.toLowerCase().includes(term)) && (status === "all" || record.status === status);
    });
  }, [rows, search, status]);

  function createBlankRecord(): SetupRecord {
    const base: Record<string, string | number | boolean | undefined> = {
      id: `${storageKey}-${Date.now()}`,
      school_id: user?.school_id ?? records[0]?.school_id ?? "school-northfield",
      name: `New ${title.replace(/s$/, "")}`,
      status: "draft",
      description: ""
    };

    fields.forEach((field) => {
      base[field.key] = field.defaultValue ?? field.options?.[0]?.value ?? "";
    });

    return base as SetupRecord;
  }

  function startAdd() {
    setMessage("");
    setEditing(createBlankRecord());
  }

  function startEdit(record: SetupRecord) {
    setMessage("");
    setEditing({ ...record });
  }

  function saveRecord() {
    if (!editing) {
      return;
    }

    if (!editing.name.trim()) {
      setMessage("Name is required.");
      return;
    }

    const nextRows = rows.some((row) => row.id === editing.id) ? rows.map((row) => (row.id === editing.id ? editing : row)) : [editing, ...rows];
    setRows(nextRows);
    writeRows(storageKey, nextRows);
    setEditing(null);
    setMessage(`${title.replace(/s$/, "")} saved.`);
  }

  function updateEditing(key: string, value: string | number | boolean) {
    if (!editing) {
      return;
    }

    setEditing({ ...editing, [key]: value });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
        actions={
          <Button type="button" className="gap-2" onClick={startAdd}>
            <Plus size={16} />
            Add
          </Button>
        }
      />
      {editing ? (
        <section className="rounded-md border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-ink">{rows.some((row) => row.id === editing.id) ? "Edit record" : "Add record"}</h2>
            <Button type="button" variant="ghost" className="gap-2" onClick={() => setEditing(null)}>
              <X size={16} />
              Cancel
            </Button>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <TextField label="Name" value={editing.name} onChange={(value) => updateEditing("name", value)} />
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Status</span>
              <select value={editing.status} onChange={(event) => updateEditing("status", event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </label>
            {fields.map((field) => (
              <SetupInput key={field.key} field={field} value={(editing as unknown as Record<string, string | number | boolean | undefined>)[field.key]} onChange={(value) => updateEditing(field.key, value)} />
            ))}
            <label className="block md:col-span-2">
              <span className="text-sm font-medium text-slate-700">Notes</span>
              <textarea value={editing.description ?? ""} onChange={(event) => updateEditing("description", event.target.value)} rows={3} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2" />
            </label>
          </div>
          {message ? <p className="mt-3 rounded-md bg-amber-50 p-3 text-sm text-amber-800">{message}</p> : null}
          <div className="mt-4">
            <Button type="button" className="gap-2" onClick={saveRecord}>
              <Save size={16} />
              Save
            </Button>
          </div>
        </section>
      ) : null}
      {message && !editing ? <p className="rounded-md bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p> : null}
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
                    <Button type="button" variant="ghost" onClick={() => startEdit(record)}>Edit</Button>
                  </td>
                </tr>
              ))}
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-sm text-slate-500">No records match the current filters.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function readRows<T extends SetupRecord>(storageKey: string, fallback: T[]) {
  if (typeof window === "undefined") {
    return fallback;
  }

  const raw = window.localStorage.getItem(storageKey);
  return raw ? (JSON.parse(raw) as T[]) : fallback;
}

function writeRows<T extends SetupRecord>(storageKey: string, rows: T[]) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(storageKey, JSON.stringify(rows));
  }
}

function TextField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2" />
    </label>
  );
}

function SetupInput({
  field,
  value,
  onChange
}: {
  field: SetupField;
  value: string | number | boolean | undefined;
  onChange: (value: string | number | boolean) => void;
}) {
  if (field.type === "checkbox") {
    return (
      <label className="flex items-center gap-3 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700">
        <input type="checkbox" checked={Boolean(value)} onChange={(event) => onChange(event.target.checked)} className="h-4 w-4 rounded border-slate-300" />
        {field.label}
      </label>
    );
  }

  if (field.type === "select") {
    return (
      <label className="block">
        <span className="text-sm font-medium text-slate-700">{field.label}</span>
        <select value={String(value ?? "")} onChange={(event) => onChange(event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand focus:ring-2">
          {field.options?.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </label>
    );
  }

  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{field.label}</span>
      <input
        type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
        value={String(value ?? "")}
        onChange={(event) => onChange(field.type === "number" ? Number(event.target.value) : event.target.value)}
        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2"
      />
    </label>
  );
}
