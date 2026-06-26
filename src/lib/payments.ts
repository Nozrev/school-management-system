import { createAuditLog } from "./audit";
import { gradeLevels, paymentPlans, paymentProofs, payments, schoolPaymentSettings, schoolYears, sections, studentApplications, students } from "./mock-data";
import type {
  AuditLog,
  PaymentDisplayRow,
  PaymentPlan,
  PaymentProof,
  PaymentProofStatus,
  PaymentRecord,
  PaymentStatus,
  SchoolPaymentSettings,
  StudentApplication,
  StudentStatus,
  User
} from "./types";

const SETTINGS_KEY = "sms.schoolPaymentSettings";
const PAYMENTS_KEY = "sms.payments";
const PAYMENT_PLANS_KEY = "sms.paymentPlans";
const PROOFS_KEY = "sms.paymentProofs";
const APPLICATIONS_KEY = "sms.studentApplications";
const AUDIT_KEY = "sms.auditLogs";

export const mockProofDataUrl =
  "data:image/svg+xml;utf8,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='480'%20height='300'%20viewBox='0%200%20480%20300'%3E%3Crect%20width='480'%20height='300'%20fill='%23f8fafc'/%3E%3Crect%20x='32'%20y='32'%20width='416'%20height='236'%20rx='8'%20fill='white'%20stroke='%23cbd5e1'/%3E%3Ctext%20x='56'%20y='82'%20font-family='Arial'%20font-size='22'%20font-weight='700'%20fill='%2317212b'%3EMock%20Payment%20Proof%3C/text%3E%3Ctext%20x='56'%20y='132'%20font-family='Arial'%20font-size='18'%20fill='%23334155'%3EFor%20local%20MVP%20testing%3C/text%3E%3Ctext%20x='56'%20y='190'%20font-family='Arial'%20font-size='14'%20fill='%2364758b'%3EReplace%20with%20Supabase%20Storage%20later%3C/text%3E%3C/svg%3E";

function isBrowser() {
  return typeof window !== "undefined";
}

function readStored<T>(key: string, fallback: T[]): T[] {
  if (!isBrowser()) {
    return fallback;
  }

  const raw = window.localStorage.getItem(key);
  return raw ? (JSON.parse(raw) as T[]) : fallback;
}

function writeStored<T>(key: string, records: T[]) {
  if (isBrowser()) {
    window.localStorage.setItem(key, JSON.stringify(records));
  }
}

function makeId(prefix: string) {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}`;
}

function appendAuditLog(log: AuditLog) {
  const logs = readStored<AuditLog>(AUDIT_KEY, []);
  writeStored(AUDIT_KEY, [log, ...logs]);
}

function canManagePayments(user: User | null) {
  return user?.role === "Admin" || user?.role === "SuperAdmin";
}

export function getStoredPaymentAuditLogs() {
  return readStored<AuditLog>(AUDIT_KEY, []);
}

export function getPaymentSettings(schoolId = "school-northfield") {
  return readStored<SchoolPaymentSettings>(SETTINGS_KEY, schoolPaymentSettings).find((settings) => settings.school_id === schoolId) ?? schoolPaymentSettings[0];
}

export function updatePaymentSettings({
  user,
  settings
}: {
  user: User;
  settings: Omit<SchoolPaymentSettings, "updated_at" | "updated_by_user_id">;
}) {
  if (!canManagePayments(user)) {
    return undefined;
  }

  const nextSettings: SchoolPaymentSettings = {
    ...settings,
    updated_at: new Date().toISOString(),
    updated_by_user_id: user.id
  };
  const allSettings = readStored<SchoolPaymentSettings>(SETTINGS_KEY, schoolPaymentSettings);
  const next = allSettings.some((item) => item.school_id === settings.school_id)
    ? allSettings.map((item) => (item.school_id === settings.school_id ? nextSettings : item))
    : [nextSettings, ...allSettings];

  writeStored(SETTINGS_KEY, next);
  appendAuditLog(
    createAuditLog({
      school_id: settings.school_id,
      actor_user_id: user.id,
      action: "payment_qr.updated",
      entity_type: "school_payment_settings",
      entity_id: settings.school_id,
      metadata: { payment_label: settings.payment_label }
    })
  );

  return nextSettings;
}

export function getAllPayments() {
  return readStored<PaymentRecord>(PAYMENTS_KEY, payments).map(normalizePaymentRecord);
}

export function getPaymentPlans() {
  return readStored(PAYMENT_PLANS_KEY, paymentPlans);
}

export function getPaymentPlanById(planId: string) {
  return getPaymentPlans().find((plan) => plan.id === planId);
}

export function savePaymentPlan({ user, plan }: { user: User; plan: PaymentPlan }) {
  if (!canManagePayments(user)) {
    return { ok: false, message: "Only Admin and SuperAdmin users can manage payment plans." };
  }

  const plans = getPaymentPlans();
  const nextPlans = plans.some((item) => item.id === plan.id) ? plans.map((item) => (item.id === plan.id ? plan : item)) : [plan, ...plans];
  writeStored(PAYMENT_PLANS_KEY, nextPlans);
  appendAuditLog(
    createAuditLog({
      school_id: plan.school_id,
      actor_user_id: user.id,
      action: "payment_plan.updated",
      entity_type: "payment_plan",
      entity_id: plan.id,
      metadata: { grade_level_id: plan.grade_level_id, school_year_id: plan.school_year_id, total_amount: String(plan.total_amount) }
    })
  );

  return { ok: true, message: "Payment plan saved." };
}

function getDefaultPaymentPlanId(payment: PaymentRecord) {
  const student = students.find((item) => item.id === payment.student_id);

  if (!student) {
    return paymentPlans[0]?.id ?? "";
  }

  return (
    getPaymentPlans().find((plan) => plan.school_year_id === payment.school_year_id && plan.grade_level_id === student.grade_level_id && plan.status === "active")?.id ??
    getPaymentPlans().find((plan) => plan.school_year_id === payment.school_year_id && plan.grade_level_id === student.grade_level_id)?.id ??
    paymentPlans[0]?.id ??
    ""
  );
}

function normalizePaymentRecord(payment: PaymentRecord) {
  if (payment.payment_plan_id) {
    return payment;
  }

  return {
    ...payment,
    payment_plan_id: getDefaultPaymentPlanId(payment)
  };
}

export function calculateAssessedAmount(payment: PaymentRecord) {
  const plan = getPaymentPlanById(payment.payment_plan_id);
  const total = plan?.total_amount ?? payment.amount_due;
  return Math.max(total - (payment.discount_amount ?? 0), 0);
}

export function getAllProofs() {
  return readStored<PaymentProof>(PROOFS_KEY, paymentProofs);
}

export function calculatePaymentStatus(amountDue: number, amountPaid: number, hasPendingProof: boolean): PaymentStatus {
  if (hasPendingProof) {
    return "pending_verification";
  }

  if (amountPaid <= 0) {
    return "unpaid";
  }

  if (amountPaid < amountDue) {
    return "partially_paid";
  }

  return "paid";
}

export function getStudentForUser(user: User | null) {
  return students.find((student) => student.user_id === user?.id);
}

export function getPaymentForStudent(studentId: string) {
  return getAllPayments().find((payment) => payment.student_id === studentId);
}

export function getStudentPaymentBundle(user: User | null) {
  const student = getStudentForUser(user);

  if (!student) {
    return undefined;
  }

  const rawPayment = getPaymentForStudent(student.id);
  const payment = rawPayment ? { ...rawPayment, amount_due: calculateAssessedAmount(rawPayment) } : undefined;
  const proofs = payment ? getAllProofs().filter((proof) => proof.payment_id === payment.id && proof.student_id === student.id) : [];

  return { student, payment, paymentPlan: payment ? getPaymentPlanById(payment.payment_plan_id) : undefined, proofs, settings: getPaymentSettings(student.school_id) };
}

export function submitPaymentProof({
  user,
  amountPaid,
  referenceNumber,
  notes,
  proofDataUrl,
  proofFileName
}: {
  user: User;
  amountPaid: string;
  referenceNumber?: string;
  notes?: string;
  proofDataUrl: string;
  proofFileName: string;
}) {
  const bundle = getStudentPaymentBundle(user);
  const amount = Number(amountPaid);

  if (user.role !== "Student") {
    return { ok: false, message: "Only students can submit payment proofs." };
  }

  if (!bundle?.payment) {
    return { ok: false, message: "No payment record was found for this student." };
  }

  if (amountPaid.trim() === "" || Number.isNaN(amount) || amount <= 0) {
    return { ok: false, message: "Amount paid must be numeric and greater than 0." };
  }

  if (!proofDataUrl) {
    return { ok: false, message: "Payment proof image is required." };
  }

  const proof: PaymentProof = {
    id: makeId("proof"),
    school_id: bundle.student.school_id,
    payment_id: bundle.payment.id,
    student_id: bundle.student.id,
    amount_paid: amount,
    reference_number: referenceNumber,
    notes,
    proof_data_url: proofDataUrl,
    proof_file_name: proofFileName,
    status: "pending",
    submitted_at: new Date().toISOString()
  };

  const proofs = [proof, ...getAllProofs()];
  writeStored(PROOFS_KEY, proofs);
  updatePaymentRecordStatus(bundle.payment.id, user.id);
  appendAuditLog(
    createAuditLog({
      school_id: bundle.student.school_id,
      actor_user_id: user.id,
      action: "payment_proof.submitted",
      entity_type: "payment_proof",
      entity_id: proof.id,
      metadata: { payment_id: bundle.payment.id, amount_paid: String(amount) }
    })
  );

  return { ok: true, message: "Payment proof submitted for review." };
}

function writePaymentRecord(payment: PaymentRecord, actorUserId: string) {
  const allPayments = getAllPayments();
  writeStored(
    PAYMENTS_KEY,
    allPayments.some((item) => item.id === payment.id) ? allPayments.map((item) => (item.id === payment.id ? payment : item)) : [payment, ...allPayments]
  );
  appendAuditLog(
    createAuditLog({
      school_id: payment.school_id,
      actor_user_id: actorUserId,
      action: "payment_record.status_updated",
      entity_type: "payment",
      entity_id: payment.id,
      metadata: { status: payment.status, amount_paid: String(payment.amount_paid) }
    })
  );
}

export function updatePaymentRecordStatus(paymentId: string, actorUserId: string) {
  const payment = getAllPayments().find((item) => item.id === paymentId);
  if (!payment) {
    return undefined;
  }

  const proofsForPayment = getAllProofs().filter((proof) => proof.payment_id === paymentId);
  const hasPendingProof = proofsForPayment.some((proof) => proof.status === "pending");
  const approvedAmount = proofsForPayment.filter((proof) => proof.status === "approved").reduce((sum, proof) => sum + proof.amount_paid, 0);
  const nextPayment: PaymentRecord = {
    ...payment,
    amount_due: calculateAssessedAmount(payment),
    amount_paid: approvedAmount,
    status: calculatePaymentStatus(calculateAssessedAmount(payment), approvedAmount, hasPendingProof),
    updated_at: new Date().toISOString()
  };

  writePaymentRecord(nextPayment, actorUserId);
  return nextPayment;
}

export function reviewPaymentProof({
  user,
  proofId,
  decision,
  rejectionReason
}: {
  user: User;
  proofId: string;
  decision: Extract<PaymentProofStatus, "approved" | "rejected">;
  rejectionReason?: string;
}) {
  if (!canManagePayments(user)) {
    return { ok: false, message: "Only Admin and SuperAdmin users can review payment proofs." };
  }

  const proof = getAllProofs().find((item) => item.id === proofId);

  if (!proof) {
    return { ok: false, message: "Payment proof was not found." };
  }

  const payment = getAllPayments().find((item) => item.id === proof.payment_id);
  if (!payment) {
    return { ok: false, message: "Cannot review proof without a valid payment record." };
  }

  if (decision === "rejected" && !rejectionReason?.trim()) {
    return { ok: false, message: "Rejection reason is required." };
  }

  if (proof.status !== "pending") {
    return { ok: false, message: "Only pending proofs can be reviewed." };
  }

  const reviewedProof: PaymentProof = {
    ...proof,
    status: decision,
    rejection_reason: decision === "rejected" ? rejectionReason : undefined,
    reviewed_at: new Date().toISOString(),
    reviewed_by_user_id: user.id
  };
  writeStored(
    PROOFS_KEY,
    getAllProofs().map((item) => (item.id === proofId ? reviewedProof : item))
  );
  const updatedPayment = updatePaymentRecordStatus(payment.id, user.id);

  appendAuditLog(
    createAuditLog({
      school_id: proof.school_id,
      actor_user_id: user.id,
      action: decision === "approved" ? "payment_proof.approved" : "payment_proof.rejected",
      entity_type: "payment_proof",
      entity_id: proof.id,
      metadata: { payment_id: payment.id, amount_paid: String(proof.amount_paid), reason: rejectionReason ?? "" }
    })
  );

  return { ok: true, message: `Payment proof ${decision}.`, payment: updatedPayment };
}

export function getPaymentDisplayRows(): PaymentDisplayRow[] {
  return getAllPayments().map((payment) => {
    const assessedPayment = { ...payment, amount_due: calculateAssessedAmount(payment) };
    const student = students.find((item) => item.id === payment.student_id);
    const schoolYear = schoolYears.find((item) => item.id === payment.school_year_id);
    const gradeLevel = student ? gradeLevels.find((item) => item.id === student.grade_level_id) : undefined;
    const section = student ? sections.find((item) => item.id === student.section_id) : undefined;
    const paymentPlan = getPaymentPlanById(payment.payment_plan_id);
    const proofs = getAllProofs().filter((proof) => proof.payment_id === payment.id);

    return { payment: assessedPayment, student, schoolYear, gradeLevel, section, paymentPlan, proofs };
  });
}

export function getApplications() {
  return readStored<StudentApplication>(APPLICATIONS_KEY, studentApplications);
}

export function updateApplicationStatus({
  user,
  applicationId,
  status
}: {
  user: User;
  applicationId: string;
  status: StudentStatus;
}) {
  if (!canManagePayments(user)) {
    return { ok: false, message: "Only Admin and SuperAdmin users can update enrollment status." };
  }

  const applications = getApplications();
  const application = applications.find((item) => item.id === applicationId);

  if (!application) {
    return { ok: false, message: "Student application was not found." };
  }

  const nextApplication = { ...application, status };
  writeStored(APPLICATIONS_KEY, applications.map((item) => (item.id === applicationId ? nextApplication : item)));
  appendAuditLog(
    createAuditLog({
      school_id: application.school_id,
      actor_user_id: user.id,
      action: "student_application.status_changed",
      entity_type: "student_application",
      entity_id: application.id,
      metadata: { status }
    })
  );

  return { ok: true, message: `Application moved to ${status.replaceAll("_", " ")}.` };
}

export function getStudentEnrollmentSummary(user: User | null) {
  const student = getStudentForUser(user);

  if (!student) {
    return undefined;
  }

  const payment = getPaymentForStudent(student.id);
  return { student, enrollmentStatus: student.status, paymentStatus: payment?.status ?? "unpaid" };
}
