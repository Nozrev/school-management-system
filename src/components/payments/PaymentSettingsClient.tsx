"use client";

import { useState } from "react";
import Image from "next/image";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { getCurrentUser } from "@/lib/auth";
import { getPaymentSettings, mockProofDataUrl, updatePaymentSettings } from "@/lib/payments";

export function PaymentSettingsClient() {
  const user = getCurrentUser();
  const current = getPaymentSettings(user?.school_id ?? "school-northfield");
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState(current.qr_code_data_url);
  const [instructions, setInstructions] = useState(current.instructions);
  const [accountName, setAccountName] = useState(current.account_name);
  const [paymentLabel, setPaymentLabel] = useState(current.payment_label);
  const [notes, setNotes] = useState(current.notes ?? "");
  const [message, setMessage] = useState("");

  function readImage(file: File) {
    const reader = new FileReader();
    reader.onload = () => setQrCodeDataUrl(String(reader.result));
    reader.readAsDataURL(file);
  }

  function saveSettings() {
    if (!user) {
      return;
    }

    const saved = updatePaymentSettings({
      user,
      settings: {
        school_id: user.school_id ?? "school-northfield",
        qr_code_data_url: qrCodeDataUrl,
        instructions,
        account_name: accountName,
        payment_label: paymentLabel,
        notes
      }
    });
    setMessage(saved ? `Payment QR settings saved at ${saved.updated_at}.` : "Only Admin and SuperAdmin users can update payment settings.");
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Payment QR" description="Manage the school QR code and payment instructions students see before submitting proof." />
      <section className="grid gap-6 rounded-md border border-slate-200 bg-white p-5 lg:grid-cols-[280px_1fr]">
        <div>
          <div className="flex aspect-square items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-slate-50">
            {qrCodeDataUrl ? <Image src={qrCodeDataUrl} alt="Current school payment QR code" width={240} height={240} unoptimized className="h-full w-full object-contain" /> : <p className="text-sm text-slate-500">No QR code</p>}
          </div>
          <p className="mt-3 text-xs text-slate-500">Last updated: {current.updated_at}</p>
        </div>
        <div className="grid gap-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">QR code image</span>
            <input type="file" accept="image/*" onChange={(event) => event.target.files?.[0] && readImage(event.target.files[0])} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
          </label>
          <Button type="button" variant="secondary" className="w-fit" onClick={() => setQrCodeDataUrl(mockProofDataUrl)}>
            Use mock QR image
          </Button>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Account name</span>
            <input value={accountName} onChange={(event) => setAccountName(event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2" />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Payment label</span>
            <input value={paymentLabel} onChange={(event) => setPaymentLabel(event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2" />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Instructions</span>
            <textarea value={instructions} onChange={(event) => setInstructions(event.target.value)} rows={4} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2" />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Notes</span>
            <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2" />
          </label>
          {message ? <p className="rounded-md bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p> : null}
          <Button type="button" className="w-fit gap-2" onClick={saveSettings}>
            <Save size={16} />
            Save QR settings
          </Button>
        </div>
      </section>
    </div>
  );
}
