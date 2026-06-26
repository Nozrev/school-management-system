"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getCurrentUser } from "@/lib/auth";
import { getStudentEnrollmentSummary, getStudentPaymentBundle, mockProofDataUrl, submitPaymentProof } from "@/lib/payments";

export function StudentPaymentClient() {
  const user = getCurrentUser();
  const bundle = getStudentPaymentBundle(user);
  const summary = getStudentEnrollmentSummary(user);
  const [amountPaid, setAmountPaid] = useState("");
  const [referenceNumber, setReferenceNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [proofDataUrl, setProofDataUrl] = useState("");
  const [proofFileName, setProofFileName] = useState("");
  const [message, setMessage] = useState("");

  function readProof(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      setProofDataUrl(String(reader.result));
      setProofFileName(file.name);
    };
    reader.readAsDataURL(file);
  }

  function submitProof() {
    if (!user) {
      return;
    }

    const result = submitPaymentProof({ user, amountPaid, referenceNumber, notes, proofDataUrl, proofFileName });
    setMessage(result.message);
    if (result.ok) {
      setAmountPaid("");
      setReferenceNumber("");
      setNotes("");
      setProofDataUrl("");
      setProofFileName("");
    }
  }

  if (!bundle?.payment || !summary) {
    return (
      <div className="space-y-6">
        <PageHeader title="Payments" description="Payment records are scoped to the logged-in student." />
        <p className="rounded-md border border-slate-200 bg-white p-5 text-sm text-slate-600">No payment record was found for this student.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Payments" description="View your payment status, scan the school QR code, and submit proof for admin review." />
      <section className="grid gap-4 md:grid-cols-4">
        <div className="rounded-md border border-slate-200 bg-white p-5">
          <p className="text-sm font-medium text-slate-500">Enrollment</p>
          <div className="mt-3"><StatusBadge status={summary.enrollmentStatus} /></div>
        </div>
        <div className="rounded-md border border-slate-200 bg-white p-5">
          <p className="text-sm font-medium text-slate-500">Payment status</p>
          <div className="mt-3"><StatusBadge status={bundle.payment.status} /></div>
        </div>
        <div className="rounded-md border border-slate-200 bg-white p-5">
          <p className="text-sm font-medium text-slate-500">Amount paid</p>
          <p className="mt-2 text-2xl font-semibold text-ink">PHP {bundle.payment.amount_paid.toLocaleString()} / {bundle.payment.amount_due.toLocaleString()}</p>
        </div>
        <div className="rounded-md border border-slate-200 bg-white p-5">
          <p className="text-sm font-medium text-slate-500">Balance</p>
          <p className="mt-2 text-2xl font-semibold text-ink">PHP {Math.max(bundle.payment.amount_due - bundle.payment.amount_paid, 0).toLocaleString()}</p>
          <p className="mt-2 text-xs text-slate-500">{bundle.paymentPlan?.name ?? "No payment plan selected"}</p>
        </div>
      </section>

      <section className="grid gap-6 rounded-md border border-slate-200 bg-white p-5 lg:grid-cols-[280px_1fr]">
        <div>
          <div className="flex aspect-square items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-slate-50">
            <Image src={bundle.settings.qr_code_data_url} alt="School payment QR code" width={240} height={240} unoptimized className="h-full w-full object-contain" />
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-ink">{bundle.settings.payment_label}</h2>
          <p className="mt-1 text-sm font-medium text-slate-700">{bundle.settings.account_name}</p>
          <p className="mt-3 text-sm leading-6 text-slate-600">{bundle.settings.instructions}</p>
          {bundle.settings.notes ? <p className="mt-3 rounded-md bg-slate-50 p-3 text-sm text-slate-600">{bundle.settings.notes}</p> : null}
        </div>
      </section>

      <section className="rounded-md border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-ink">Submit Payment Proof</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Amount paid</span>
            <input value={amountPaid} onChange={(event) => setAmountPaid(event.target.value)} inputMode="decimal" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2" />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Reference number</span>
            <input value={referenceNumber} onChange={(event) => setReferenceNumber(event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2" />
          </label>
          <label className="block md:col-span-2">
            <span className="text-sm font-medium text-slate-700">Notes</span>
            <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2" />
          </label>
          <div className="md:col-span-2">
            <input type="file" accept="image/*" onChange={(event) => event.target.files?.[0] && readProof(event.target.files[0])} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            <Button type="button" variant="secondary" className="mt-3" onClick={() => {
              setProofDataUrl(mockProofDataUrl);
              setProofFileName("mock-payment-proof.svg");
            }}>
              Use mock proof image
            </Button>
          </div>
        </div>
        {proofDataUrl ? <Image src={proofDataUrl} alt="Selected payment proof preview" width={480} height={300} unoptimized className="mt-4 max-h-56 rounded-md border border-slate-200 object-contain" /> : null}
        {message ? <p className="mt-4 rounded-md bg-slate-50 p-3 text-sm text-slate-700">{message}</p> : null}
        <Button type="button" className="mt-4 gap-2" onClick={submitProof}>
          <Upload size={16} />
          Submit proof
        </Button>
      </section>

      <section className="overflow-hidden rounded-md border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-5">
          <h2 className="text-lg font-semibold text-ink">Payment Ledger</h2>
          <p className="mt-1 text-sm text-slate-600">All submitted proofs remain visible, including pending, approved, and rejected submissions.</p>
        </div>
        {bundle.proofs.length === 0 ? (
          <p className="p-5 text-sm text-slate-600">No payment proofs have been submitted yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Proof</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Submitted</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Reason</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bundle.proofs.map((proof) => (
                  <tr key={proof.id}>
                    <td className="px-4 py-3 text-sm font-semibold text-ink">{proof.proof_file_name}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">PHP {proof.amount_paid.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm"><StatusBadge status={proof.status} /></td>
                    <td className="px-4 py-3 text-sm text-slate-600">{proof.submitted_at}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{proof.rejection_reason ?? ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
