"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getCurrentUser } from "@/lib/auth";
import { getAllProofs, getPaymentDisplayRows, getPaymentPlans, reviewPaymentProof } from "@/lib/payments";
import { gradeLevels, schoolYears, sections, students } from "@/lib/mock-data";

export function AdminPaymentReviewClient() {
  const user = getCurrentUser();
  const [filters, setFilters] = useState({
    status: "all",
    studentId: "all",
    paymentStatus: "all",
    paymentPlanId: "all",
    gradeLevelId: "all",
    sectionId: "all",
    schoolYearId: "all"
  });
  const [selectedProofId, setSelectedProofId] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [message, setMessage] = useState("");
  const rows = getPaymentDisplayRows();
  const proofs = getAllProofs();
  const paymentPlans = getPaymentPlans();
  const reviewRows = useMemo(() => {
    return proofs
      .map((proof) => {
        const row = rows.find((candidate) => candidate.payment.id === proof.payment_id);
        return { proof, row };
      })
      .filter(({ proof, row }) => {
        return (
          row &&
          (filters.status === "all" || proof.status === filters.status) &&
          (filters.studentId === "all" || proof.student_id === filters.studentId) &&
          (filters.paymentStatus === "all" || row.payment.status === filters.paymentStatus) &&
          (filters.paymentPlanId === "all" || row.payment.payment_plan_id === filters.paymentPlanId) &&
          (filters.gradeLevelId === "all" || row.student?.grade_level_id === filters.gradeLevelId) &&
          (filters.sectionId === "all" || row.student?.section_id === filters.sectionId) &&
          (filters.schoolYearId === "all" || row.payment.school_year_id === filters.schoolYearId)
        );
      });
  }, [filters, proofs, rows]);
  const selected = reviewRows.find((item) => item.proof.id === selectedProofId) ?? reviewRows[0];

  function setFilter(key: keyof typeof filters, value: string) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function review(decision: "approved" | "rejected") {
    if (!user || !selected) {
      return;
    }

    const result = reviewPaymentProof({ user, proofId: selected.proof.id, decision, rejectionReason });
    setMessage(result.message);
    if (result.ok) {
      setRejectionReason("");
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Payment Review" description="Review submitted payment proofs, approve valid payments, or reject with a reason." />
      <section className="grid gap-4 rounded-md border border-slate-200 bg-white p-5 md:grid-cols-4 xl:grid-cols-7">
        <Filter label="Proof status" value={filters.status} onChange={(value) => setFilter("status", value)} options={["pending", "approved", "rejected"].map((status) => ({ value: status, label: status }))} />
        <Filter label="Payment status" value={filters.paymentStatus} onChange={(value) => setFilter("paymentStatus", value)} options={["unpaid", "pending_verification", "partially_paid", "paid", "rejected"].map((status) => ({ value: status, label: status }))} />
        <Filter label="Payment plan" value={filters.paymentPlanId} onChange={(value) => setFilter("paymentPlanId", value)} options={paymentPlans.map((plan) => ({ value: plan.id, label: plan.name }))} />
        <Filter label="Student" value={filters.studentId} onChange={(value) => setFilter("studentId", value)} options={students.map((student) => ({ value: student.id, label: student.full_name }))} />
        <Filter label="Grade level" value={filters.gradeLevelId} onChange={(value) => setFilter("gradeLevelId", value)} options={gradeLevels.map((gradeLevel) => ({ value: gradeLevel.id, label: gradeLevel.name }))} />
        <Filter label="Section" value={filters.sectionId} onChange={(value) => setFilter("sectionId", value)} options={sections.map((section) => ({ value: section.id, label: section.name }))} />
        <Filter label="School year" value={filters.schoolYearId} onChange={(value) => setFilter("schoolYearId", value)} options={schoolYears.map((schoolYear) => ({ value: schoolYear.id, label: schoolYear.name }))} />
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <section className="overflow-hidden rounded-md border border-slate-200 bg-white">
          {reviewRows.length === 0 ? (
            <p className="p-5 text-sm text-slate-600">No payment proofs match the selected filters.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Student</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Ledger</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Plan</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Proof</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Status</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {reviewRows.map(({ proof, row }) => (
                    <tr key={proof.id}>
                      <td className="px-4 py-3 text-sm font-semibold text-ink">{row?.student?.full_name}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">
                        Paid PHP {row?.payment.amount_paid.toLocaleString()} / PHP {row?.payment.amount_due.toLocaleString()}
                        <span className="block text-xs text-slate-500">Balance PHP {Math.max((row?.payment.amount_due ?? 0) - (row?.payment.amount_paid ?? 0), 0).toLocaleString()}</span>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600">{row?.paymentPlan?.name}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{proof.proof_file_name}</td>
                      <td className="px-4 py-3 text-sm"><StatusBadge status={proof.status} /></td>
                      <td className="px-4 py-3 text-right"><Button variant="ghost" onClick={() => setSelectedProofId(proof.id)}>View</Button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <aside className="rounded-md border border-slate-200 bg-white p-5">
          {selected ? (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-ink">{selected.row?.student?.full_name}</h2>
                <p className="text-sm text-slate-600">Payment: PHP {selected.row?.payment.amount_paid.toLocaleString()} / {selected.row?.payment.amount_due.toLocaleString()}</p>
                <p className="text-sm text-slate-600">Balance: PHP {Math.max((selected.row?.payment.amount_due ?? 0) - (selected.row?.payment.amount_paid ?? 0), 0).toLocaleString()}</p>
                <p className="text-sm text-slate-600">Plan: {selected.row?.paymentPlan?.name ?? "No plan"}</p>
                <div className="mt-2"><StatusBadge status={selected.row?.payment.status ?? "unpaid"} /></div>
              </div>
              <Image src={selected.proof.proof_data_url} alt="Payment proof detail" width={480} height={300} unoptimized className="max-h-64 w-full rounded-md border border-slate-200 object-contain" />
              <div className="text-sm text-slate-600">
                <p>Reference: {selected.proof.reference_number || "None"}</p>
                <p>Notes: {selected.proof.notes || "None"}</p>
                <p>Submitted: {selected.proof.submitted_at}</p>
              </div>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Rejection reason</span>
                <textarea value={rejectionReason} onChange={(event) => setRejectionReason(event.target.value)} rows={3} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2" />
              </label>
              {message ? <p className="rounded-md bg-slate-50 p-3 text-sm text-slate-700">{message}</p> : null}
              <div className="flex flex-wrap gap-2">
                <Button type="button" onClick={() => review("approved")}>Approve</Button>
                <Button type="button" variant="secondary" onClick={() => review("rejected")}>Reject</Button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-600">Select a payment proof to review.</p>
          )}
        </aside>
      </div>
    </div>
  );
}

function Filter({
  label,
  value,
  options,
  onChange
}: {
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
        <option value="all">All</option>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </label>
  );
}
