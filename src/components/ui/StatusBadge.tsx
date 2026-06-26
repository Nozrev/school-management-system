import { clsx } from "clsx";

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={clsx(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize",
        ["active", "accepted", "enrolled", "approved", "paid"].includes(status) && "bg-emerald-100 text-emerald-800",
        ["draft", "pending", "for_review", "pending_verification", "partially_paid", "unpaid"].includes(status) && "bg-amber-100 text-amber-800",
        ["rejected", "archived"].includes(status) && "bg-slate-200 text-slate-700"
      )}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}
