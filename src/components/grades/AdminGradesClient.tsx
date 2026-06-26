"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAllGrades, getGradeDisplayRows } from "@/lib/gradebook";
import { gradeLevels, gradingPeriods, schoolYears, sections, subjects, teachers } from "@/lib/mock-data";

export function AdminGradesClient() {
  const [filters, setFilters] = useState({
    schoolYearId: "all",
    gradeLevelId: "all",
    sectionId: "all",
    subjectId: "all",
    teacherId: "all",
    gradingPeriodId: "all"
  });

  const rows = useMemo(() => {
    return getGradeDisplayRows(getAllGrades()).filter((row) => {
      return (
        (filters.schoolYearId === "all" || row.grade.school_year_id === filters.schoolYearId) &&
        (filters.gradeLevelId === "all" || row.student?.grade_level_id === filters.gradeLevelId) &&
        (filters.sectionId === "all" || row.student?.section_id === filters.sectionId) &&
        (filters.subjectId === "all" || row.grade.subject_id === filters.subjectId) &&
        (filters.teacherId === "all" || row.grade.teacher_id === filters.teacherId) &&
        (filters.gradingPeriodId === "all" || row.grade.grading_period_id === filters.gradingPeriodId)
      );
    });
  }, [filters]);

  function setFilter(key: keyof typeof filters, value: string) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Grade Records" description="Read-only MVP view for admins to inspect submitted grade records across sections and subjects." />
      <section className="grid gap-4 rounded-md border border-slate-200 bg-white p-5 md:grid-cols-3">
        <Filter label="School year" value={filters.schoolYearId} onChange={(value) => setFilter("schoolYearId", value)} options={schoolYears.map((item) => ({ value: item.id, label: item.name }))} />
        <Filter label="Grade level" value={filters.gradeLevelId} onChange={(value) => setFilter("gradeLevelId", value)} options={gradeLevels.map((item) => ({ value: item.id, label: item.name }))} />
        <Filter label="Section" value={filters.sectionId} onChange={(value) => setFilter("sectionId", value)} options={sections.map((item) => ({ value: item.id, label: item.name }))} />
        <Filter label="Subject" value={filters.subjectId} onChange={(value) => setFilter("subjectId", value)} options={subjects.map((item) => ({ value: item.id, label: `${item.code} - ${item.name}` }))} />
        <Filter label="Teacher" value={filters.teacherId} onChange={(value) => setFilter("teacherId", value)} options={teachers.map((item) => ({ value: item.id, label: item.full_name }))} />
        <Filter label="Grading period" value={filters.gradingPeriodId} onChange={(value) => setFilter("gradingPeriodId", value)} options={gradingPeriods.map((item) => ({ value: item.id, label: item.name }))} />
      </section>
      <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
        {rows.length === 0 ? (
          <p className="p-5 text-sm text-slate-600">No grade records match the selected filters.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Student</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Section</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Subject</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Teacher</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Period</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr key={row.grade.id}>
                    <td className="px-4 py-3 text-sm font-semibold text-ink">{row.student?.full_name}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{row.section?.name}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{row.subject?.code} - {row.subject?.name}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{row.teacher?.full_name}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{row.period?.name}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{row.grade.grade}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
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
