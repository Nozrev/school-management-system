import type { AuditLog } from "./types";

type AuditInput = Omit<AuditLog, "id" | "created_at">;

export function createAuditLog(input: AuditInput): AuditLog {
  return {
    ...input,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString()
  };
}

export function describeAuditAction(action: string) {
  return action
    .split(".")
    .map((part) => part.replaceAll("_", " "))
    .join(" - ");
}
