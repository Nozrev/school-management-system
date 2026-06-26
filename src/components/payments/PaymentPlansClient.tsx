"use client";

import { useMemo, useState } from "react";
import { Plus, Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getCurrentUser } from "@/lib/auth";
import { gradeLevels, schoolYears } from "@/lib/mock-data";
import { getPaymentPlans, savePaymentPlan } from "@/lib/payments";
import type { PaymentPlan, PaymentPlanType } from "@/lib/types";

const planTypes: PaymentPlanType[] = ["full", "quarterly", "monthly", "custom"];

export function PaymentPlansClient() {
  const user = getCurrentUser();
  const activeSchoolYear = schoolYears.find((year) => year.status === "active");
  const [plans, setPlans] = useState(() => getPaymentPlans());
  const [editing, setEditing] = useState<PaymentPlan>(plans[0] ?? makeBlankPlan());
  const [message, setMessage] = useState("");
  const filteredPlans = useMemo(() => plans.filter((plan) => plan.school_year_id === (activeSchoolYear?.id ?? plan.school_year_id)), [activeSchoolYear?.id, plans]);

  function makeBlankPlan(): PaymentPlan {
    return {
      id: `plan-${Date.now()}`,
      school_id: user?.school_id ?? "school-northfield",
      school_year_id: activeSchoolYear?.id ?? schoolYears[0]?.id ?? "sy-2026",
      grade_level_id: gradeLevels[0]?.id ?? "grade-7",
      name: "New Payment Plan",
      plan_type: "full",
      total_amount: 0,
      downpayment_amount: 0,
      installments: [],
      notes: "",
      status: "draft"
    };
  }

  function save() {
    if (!user) {
      return;
    }

    const total = Number(editing.total_amount);
    const downpayment = Number(editing.downpayment_amount ?? 0);
    const result = savePaymentPlan({
      user,
      plan: {
        ...editing,
        total_amount: Number.isNaN(total) ? 0 : total,
        downpayment_amount: Number.isNaN(downpayment) ? 0 : downpayment
      }
    });
    setMessage(result.message);
    setPlans(getPaymentPlans());
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tuition and Fee Setup"
        description="Set tuition and payment plans by school year and grade level. Student billing uses these plans instead of fixed student amounts."
        actions={
          <Button type="button" variant="secondary" className="gap-2" onClick={() => setEditing(makeBlankPlan())}>
            <Plus size={16} />
            New plan
          </Button>
        }
      />
      <section className="rounded-md border border-slate-200 bg-white p-4 text-sm text-slate-700">
        Active school year: <span className="font-semibold text-ink">{activeSchoolYear?.name ?? "Not set"}</span>
      </section>
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <section className="overflow-hidden rounded-md border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Plan</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Grade</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Total</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Status</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPlans.map((plan) => (
                  <tr key={plan.id}>
                    <td className="px-4 py-3 text-sm font-semibold text-ink">{plan.name}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{gradeLevels.find((grade) => grade.id === plan.grade_level_id)?.name}</td>
                    <td className="px-4 py-3 text-sm capitalize text-slate-600">{plan.plan_type}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">PHP {plan.total_amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm"><StatusBadge status={plan.status} /></td>
                    <td className="px-4 py-3 text-right"><Button type="button" variant="ghost" onClick={() => setEditing(plan)}>Edit</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <aside className="rounded-md border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-ink">Plan details</h2>
          <div className="mt-4 grid gap-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Plan name</span>
              <input value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">School year</span>
              <select value={editing.school_year_id} onChange={(event) => setEditing({ ...editing, school_year_id: event.target.value })} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                {schoolYears.map((year) => <option key={year.id} value={year.id}>{year.name}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Grade level</span>
              <select value={editing.grade_level_id} onChange={(event) => setEditing({ ...editing, grade_level_id: event.target.value })} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                {gradeLevels.map((grade) => <option key={grade.id} value={grade.id}>{grade.name}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Payment plan</span>
              <select value={editing.plan_type} onChange={(event) => setEditing({ ...editing, plan_type: event.target.value as PaymentPlanType })} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                {planTypes.map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Total amount</span>
              <input value={editing.total_amount} onChange={(event) => setEditing({ ...editing, total_amount: Number(event.target.value) })} inputMode="decimal" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Downpayment amount</span>
              <input value={editing.downpayment_amount ?? 0} onChange={(event) => setEditing({ ...editing, downpayment_amount: Number(event.target.value) })} inputMode="decimal" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Notes</span>
              <textarea value={editing.notes ?? ""} onChange={(event) => setEditing({ ...editing, notes: event.target.value })} rows={3} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </label>
            {message ? <p className="rounded-md bg-slate-50 p-3 text-sm text-slate-700">{message}</p> : null}
            <Button type="button" className="gap-2" onClick={save}>
              <Save size={16} />
              Save payment plan
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
