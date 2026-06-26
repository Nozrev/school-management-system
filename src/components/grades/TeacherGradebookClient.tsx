"use client";

import { useMemo, useState } from "react";
import { Download, Save, Upload } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getCurrentUser } from "@/lib/auth";
import {
  canTeacherGrade,
  generateCsvTemplate,
  getAssignmentContext,
  getGradesForAssignment,
  getOpenableGradingPeriods,
  getStudentsForSection,
  getTeacherAssignments,
  importCsvGrades,
  validateCsvForImport
} from "@/lib/gradebook";
import type { CsvValidationResult } from "@/lib/types";

export function TeacherGradebookClient() {
  const user = getCurrentUser();
  const assignments = useMemo(() => getTeacherAssignments(user), [user]);
  const [assignmentId, setAssignmentId] = useState(assignments[0]?.id ?? "");
  const context = assignmentId ? getAssignmentContext(assignmentId) : undefined;
  const periods = context ? getOpenableGradingPeriods(context.schoolYear.id) : [];
  const [gradingPeriodId, setGradingPeriodId] = useState(periods[0]?.id ?? "");
  const activePeriod = periods.find((period) => period.id === gradingPeriodId);
  const sectionStudents = context ? getStudentsForSection(context.section.id) : [];
  const existingGrades = context ? getGradesForAssignment(context.assignment.id, gradingPeriodId) : [];
  const [manualGrades, setManualGrades] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [csvPreview, setCsvPreview] = useState<CsvValidationResult | null>(null);
  const [csvName, setCsvName] = useState("");
  const [pastedCsv, setPastedCsv] = useState("");

  const auth = user && assignmentId && gradingPeriodId ? canTeacherGrade(user, assignmentId, gradingPeriodId) : { allowed: false, reason: "Select an assignment and grading period." };

  function gradeValueFor(studentId: string) {
    return manualGrades[studentId] ?? String(existingGrades.find((grade) => grade.student_id === studentId)?.grade ?? "");
  }

  function downloadTemplate() {
    if (!assignmentId || !gradingPeriodId) {
      return;
    }

    const csv = generateCsvTemplate(assignmentId, gradingPeriodId);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "grade-template.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function saveGrades() {
    if (!user) {
      return;
    }

    import("@/lib/gradebook").then(({ saveManualGrades }) => {
      const result = saveManualGrades({
        user,
        assignmentId,
        gradingPeriodId,
        entries: sectionStudents.map((student) => ({ student_id: student.id, grade: gradeValueFor(student.id) }))
      });
      setMessage(result.message);
    });
  }

  function handleCsvText(csvText: string, fileName: string) {
    if (!user) {
      return;
    }

    setCsvName(fileName);
    setCsvPreview(validateCsvForImport({ csvText, user, assignmentId, gradingPeriodId }));
    setMessage("");
  }

  function importValidCsv() {
    if (!user || !csvPreview) {
      return;
    }

    const result = importCsvGrades({ user, assignmentId, gradingPeriodId, validation: csvPreview });
    setMessage(result.message);
    if (result.ok) {
      setCsvPreview(null);
      setManualGrades({});
    }
  }

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Teacher Grade Entry"
        description="Encode grades manually or import one-row-per-student CSV files generated from your assigned curriculum."
        actions={
          <Button type="button" variant="secondary" className="gap-2" onClick={downloadTemplate}>
            <Download size={16} />
            CSV template
          </Button>
        }
      />

      <section className="rounded-md border border-slate-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-3">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Assigned section and subject</span>
            <select
              value={assignmentId}
              onChange={(event) => {
                const nextAssignmentId = event.target.value;
                const nextContext = getAssignmentContext(nextAssignmentId);
                const nextPeriods = nextContext ? getOpenableGradingPeriods(nextContext.schoolYear.id) : [];
                setAssignmentId(nextAssignmentId);
                setGradingPeriodId(nextPeriods[0]?.id ?? "");
                setManualGrades({});
                setCsvPreview(null);
              }}
              className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand focus:ring-2"
            >
              {assignments.map((assignment) => (
                <option key={assignment.id} value={assignment.id}>
                  {assignment.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Grading period</span>
            <select
              value={gradingPeriodId}
              onChange={(event) => {
                setGradingPeriodId(event.target.value);
                setCsvPreview(null);
              }}
              className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand focus:ring-2"
            >
              {periods.map((period) => (
                <option key={period.id} value={period.id}>
                  {period.name} {period.is_open ? "(open)" : "(closed)"}
                </option>
              ))}
            </select>
          </label>
          <div className="rounded-md bg-slate-50 p-3 text-sm text-slate-700">
            {context ? (
              <>
                <p className="font-semibold text-ink">{context.section.name}</p>
                <p>{context.subject.code} - {context.subject.name}</p>
                <p>{context.schoolYear.name}</p>
              </>
            ) : (
              <p>No assignment selected.</p>
            )}
          </div>
        </div>
        {!auth.allowed ? <p className="mt-4 rounded-md bg-amber-50 p-3 text-sm text-amber-800">{auth.reason}</p> : null}
        {message ? <p className="mt-4 rounded-md bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p> : null}
      </section>

      <section className="rounded-md border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-ink">Manual Grade Entry</h2>
            <p className="text-sm text-slate-600">Only open periods can be saved. Existing grades are updated by student, subject, period, and school year.</p>
          </div>
          <Button type="button" className="gap-2" disabled={!auth.allowed} onClick={saveGrades}>
            <Save size={16} />
            Save grades
          </Button>
        </div>
        {sectionStudents.length === 0 ? (
          <p className="p-5 text-sm text-slate-600">No enrolled students were found for this section.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Student number</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Student</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sectionStudents.map((student) => (
                  <tr key={student.id}>
                    <td className="px-4 py-3 text-sm text-slate-600">{student.student_number}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-ink">{student.full_name}</td>
                    <td className="px-4 py-3">
                      <input
                        value={gradeValueFor(student.id)}
                        onChange={(event) => setManualGrades((current) => ({ ...current, [student.id]: event.target.value }))}
                        inputMode="decimal"
                        disabled={!auth.allowed}
                        className="w-28 rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2 disabled:bg-slate-100"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-md border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-ink">CSV Upload and Validation Preview</h2>
            <p className="text-sm text-slate-600">Upload the generated template, preview row errors, then import only when all rows pass.</p>
          </div>
          <label className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-ink hover:bg-slate-50">
            <Upload size={16} />
            Upload CSV
            <input
              type="file"
              accept=".csv,text/csv"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) {
                  return;
                }
                file.text().then((text) => handleCsvText(text, file.name));
              }}
            />
          </label>
        </div>
        <div className="mt-5 grid gap-3">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Paste CSV for validation</span>
            <textarea
              value={pastedCsv}
              onChange={(event) => setPastedCsv(event.target.value)}
              rows={5}
              placeholder="student_id,student_number,student_name,subject_code,subject_name,grading_period,grade"
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand focus:ring-2"
            />
          </label>
          <Button type="button" variant="secondary" className="w-fit" onClick={() => handleCsvText(pastedCsv, "pasted-grade-import.csv")}>
            Preview pasted CSV
          </Button>
        </div>
        {csvPreview ? (
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm font-semibold text-ink">{csvName}</p>
              <StatusBadge status={csvPreview.canImport ? "accepted" : "rejected"} />
              <Button type="button" disabled={!csvPreview.canImport} onClick={importValidCsv}>Import valid CSV</Button>
            </div>
            {csvPreview.errors.length > 0 ? (
              <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">
                {csvPreview.errors.map((error) => <p key={error}>{error}</p>)}
              </div>
            ) : null}
            <div className="overflow-x-auto rounded-md border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Row</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Student</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Subject</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Period</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Grade</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Validation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {csvPreview.rows.map((row) => (
                    <tr key={`${row.rowNumber}-${row.student_id}`}>
                      <td className="px-4 py-3 text-sm text-slate-600">{row.rowNumber}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{row.student_name || row.student_id}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{row.subject_code}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{row.grading_period}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{row.grade}</td>
                      <td className="px-4 py-3 text-sm">
                        {row.errors.length === 0 ? <span className="font-semibold text-emerald-700">Valid</span> : <span className="text-red-700">{row.errors.join(" ")}</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <p className="mt-5 rounded-md bg-slate-50 p-4 text-sm text-slate-600">No CSV selected yet. Download the template for the selected assignment and period first.</p>
        )}
        {activePeriod && !activePeriod.is_open ? <p className="mt-4 rounded-md bg-amber-50 p-3 text-sm text-amber-800">CSV import is disabled because {activePeriod.name} is closed.</p> : null}
      </section>
    </div>
  );
}
