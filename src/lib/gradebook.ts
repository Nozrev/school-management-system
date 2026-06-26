import { createAuditLog } from "./audit";
import {
  curriculum,
  gradeImportHistory,
  gradeLevels,
  gradingPeriods,
  schoolYears,
  sections,
  studentGrades,
  students,
  subjects,
  teacherAssignments,
  teachers
} from "./mock-data";
import type {
  AuditLog,
  CsvValidationResult,
  CsvValidationRow,
  GradebookContext,
  GradeImportHistory,
  GradingPeriod,
  Student,
  StudentGrade,
  Teacher,
  TeacherAssignment,
  User
} from "./types";

const GRADES_KEY = "sms.studentGrades";
const IMPORT_HISTORY_KEY = "sms.gradeImportHistory";
const AUDIT_KEY = "sms.auditLogs";

export const csvTemplateHeaders = [
  "student_id",
  "student_number",
  "student_name",
  "subject_code",
  "subject_name",
  "grading_period",
  "grade"
];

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

export function getStoredAuditLogs() {
  return readStored<AuditLog>(AUDIT_KEY, []);
}

export function getTeacherForUser(user: User | null): Teacher | undefined {
  if (!user) {
    return undefined;
  }

  return teachers.find((teacher) => teacher.user_id === user.id);
}

export function getTeacherAssignments(user: User | null) {
  const teacher = getTeacherForUser(user);

  if (!teacher) {
    return [];
  }

  return teacherAssignments.filter((assignment) => assignment.teacher_id === teacher.id && assignment.status === "active");
}

export function getAssignmentContext(assignmentId: string): GradebookContext | undefined {
  const assignment = teacherAssignments.find((item) => item.id === assignmentId);
  if (!assignment) {
    return undefined;
  }

  const schoolYear = schoolYears.find((item) => item.id === assignment.school_year_id);
  const section = sections.find((item) => item.id === assignment.section_id);
  const subject = subjects.find((item) => item.id === assignment.subject_id);
  const curriculumItem = curriculum.find((item) => item.id === assignment.curriculum_id);
  const teacher = teachers.find((item) => item.id === assignment.teacher_id);
  const gradeLevel = section ? gradeLevels.find((item) => item.id === section.grade_level_id) : undefined;

  if (!schoolYear || !section || !subject || !curriculumItem || !teacher || !gradeLevel) {
    return undefined;
  }

  return { assignment, schoolYear, gradeLevel, section, subject, curriculum: curriculumItem, teacher };
}

export function getOpenableGradingPeriods(schoolYearId: string) {
  return gradingPeriods.filter((period) => period.school_year_id === schoolYearId);
}

export function getStudentsForSection(sectionId: string) {
  return students.filter((student) => student.section_id === sectionId && student.status === "enrolled");
}

export function getAllGrades() {
  return readStored<StudentGrade>(GRADES_KEY, studentGrades);
}

export function getAllImportHistory() {
  return readStored<GradeImportHistory>(IMPORT_HISTORY_KEY, gradeImportHistory);
}

export function getGradesForAssignment(assignmentId: string, gradingPeriodId: string) {
  const context = getAssignmentContext(assignmentId);

  if (!context) {
    return [];
  }

  return getAllGrades().filter(
    (grade) =>
      grade.teacher_assignment_id === assignmentId &&
      grade.subject_id === context.subject.id &&
      grade.school_year_id === context.schoolYear.id &&
      grade.grading_period_id === gradingPeriodId
  );
}

export function canTeacherGrade(user: User | null, assignmentId: string, gradingPeriodId: string) {
  const teacher = getTeacherForUser(user);
  const context = getAssignmentContext(assignmentId);
  const period = gradingPeriods.find((item) => item.id === gradingPeriodId);

  if (!teacher || !context || !period) {
    return { allowed: false, reason: "Teacher, assignment, or grading period was not found." };
  }

  if (context.teacher.id !== teacher.id) {
    return { allowed: false, reason: "Teacher is not assigned to the selected section and subject." };
  }

  if (period.school_year_id !== context.schoolYear.id) {
    return { allowed: false, reason: "Grading period does not belong to the assignment school year." };
  }

  if (!period.is_open) {
    return { allowed: false, reason: "The selected grading period is closed." };
  }

  return { allowed: true, reason: "" };
}

export function saveManualGrades({
  user,
  assignmentId,
  gradingPeriodId,
  entries
}: {
  user: User;
  assignmentId: string;
  gradingPeriodId: string;
  entries: Array<{ student_id: string; grade: string }>;
}) {
  const auth = canTeacherGrade(user, assignmentId, gradingPeriodId);
  const context = getAssignmentContext(assignmentId);

  if (!auth.allowed || !context) {
    return { ok: false, message: auth.reason, savedCount: 0 };
  }

  const sectionStudents = getStudentsForSection(context.section.id);
  const grades = getAllGrades();
  let savedCount = 0;
  const validationErrors: string[] = [];

  for (const entry of entries) {
    const student = sectionStudents.find((item) => item.id === entry.student_id);
    const gradeValue = Number(entry.grade);

    if (!student) {
      validationErrors.push(`Student ${entry.student_id} does not belong to the selected section.`);
      continue;
    }

    if (entry.grade.trim() === "") {
      continue;
    }

    if (Number.isNaN(gradeValue) || gradeValue < 0 || gradeValue > 100) {
      validationErrors.push(`${student.full_name} has an invalid grade. Grades must be numeric values from 0 to 100.`);
      continue;
    }
  }

  if (validationErrors.length > 0) {
    return { ok: false, message: validationErrors.join(" "), savedCount: 0 };
  }

  for (const entry of entries) {
    const student = sectionStudents.find((item) => item.id === entry.student_id);
    const gradeValue = Number(entry.grade);

    if (!student || entry.grade.trim() === "") {
      continue;
    }

    const existingIndex = grades.findIndex(
      (grade) =>
        grade.student_id === student.id &&
        grade.subject_id === context.subject.id &&
        grade.grading_period_id === gradingPeriodId &&
        grade.school_year_id === context.schoolYear.id
    );

    const nextGrade: StudentGrade = {
      id: existingIndex >= 0 ? grades[existingIndex].id : makeId("grade"),
      school_id: context.assignment.school_id,
      student_id: student.id,
      school_year_id: context.schoolYear.id,
      grading_period_id: gradingPeriodId,
      subject_id: context.subject.id,
      teacher_assignment_id: assignmentId,
      teacher_id: context.teacher.id,
      grade: gradeValue,
      remarks: "Submitted",
      status: "submitted",
      updated_at: new Date().toISOString()
    };

    if (existingIndex >= 0) {
      grades[existingIndex] = nextGrade;
    } else {
      grades.push(nextGrade);
    }

    appendAuditLog(
      createAuditLog({
        school_id: context.assignment.school_id,
        actor_user_id: user.id,
        action: existingIndex >= 0 ? "student_grade.updated" : "student_grade.created",
        entity_type: "student_grade",
        entity_id: nextGrade.id,
        metadata: { student_id: student.id, subject_id: context.subject.id, grading_period_id: gradingPeriodId }
      })
    );

    savedCount += 1;
  }

  writeStored(GRADES_KEY, grades);
  return { ok: true, message: `${savedCount} grade record${savedCount === 1 ? "" : "s"} saved.`, savedCount };
}

export function generateCsvTemplate(assignmentId: string, gradingPeriodId: string) {
  const context = getAssignmentContext(assignmentId);
  const period = gradingPeriods.find((item) => item.id === gradingPeriodId);

  if (!context || !period) {
    return "";
  }

  const rows = getStudentsForSection(context.section.id).map((student) => [
    student.id,
    student.student_number,
    student.full_name,
    context.subject.code,
    context.subject.name,
    period.name,
    ""
  ]);

  return [csvTemplateHeaders, ...rows].map((row) => row.map(formatCsvCell).join(",")).join("\n");
}

function formatCsvCell(value: string) {
  return value.includes(",") || value.includes("\"") ? `"${value.replaceAll("\"", "\"\"")}"` : value;
}

export function parseCsv(csvText: string) {
  return csvText
    .trim()
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const cells: string[] = [];
      let current = "";
      let quoted = false;

      for (let index = 0; index < line.length; index += 1) {
        const char = line[index];
        const next = line[index + 1];

        if (char === "\"" && quoted && next === "\"") {
          current += "\"";
          index += 1;
        } else if (char === "\"") {
          quoted = !quoted;
        } else if (char === "," && !quoted) {
          cells.push(current.trim());
          current = "";
        } else {
          current += char;
        }
      }

      cells.push(current.trim());
      return cells;
    });
}

export function validateCsvForImport({
  csvText,
  user,
  assignmentId,
  gradingPeriodId
}: {
  csvText: string;
  user: User;
  assignmentId: string;
  gradingPeriodId: string;
}): CsvValidationResult {
  const context = getAssignmentContext(assignmentId);
  const period = gradingPeriods.find((item) => item.id === gradingPeriodId);
  const auth = canTeacherGrade(user, assignmentId, gradingPeriodId);
  const parsedRows = parseCsv(csvText);
  const headers = parsedRows[0] ?? [];
  const bodyRows = parsedRows.slice(1);
  const resultRows: CsvValidationRow[] = [];
  const globalErrors: string[] = [];
  const seenStudentIds = new Set<string>();

  if (!context || !period) {
    globalErrors.push("Assignment or grading period was not found.");
  }

  if (!auth.allowed) {
    globalErrors.push(auth.reason);
  }

  if (headers.join(",") !== csvTemplateHeaders.join(",")) {
    globalErrors.push(`CSV headers must exactly match: ${csvTemplateHeaders.join(",")}`);
  }

  if (bodyRows.length === 0) {
    globalErrors.push("CSV has no student rows.");
  }

  for (const [index, row] of bodyRows.entries()) {
    const csvRow: CsvValidationRow = {
      rowNumber: index + 2,
      student_id: row[0] ?? "",
      student_number: row[1] ?? "",
      student_name: row[2] ?? "",
      subject_code: row[3] ?? "",
      subject_name: row[4] ?? "",
      grading_period: row[5] ?? "",
      grade: row[6] ?? "",
      errors: []
    };

    const student = context ? students.find((item) => item.id === csvRow.student_id) : undefined;
    const gradeValue = Number(csvRow.grade);

    if (!student) {
      csvRow.errors.push("Student was not found.");
    } else if (context && student.section_id !== context.section.id) {
      csvRow.errors.push("Student does not belong to the selected section.");
    }

    if (seenStudentIds.has(csvRow.student_id)) {
      csvRow.errors.push("Duplicate student row.");
    }

    if (csvRow.student_id) {
      seenStudentIds.add(csvRow.student_id);
    }

    if (context && csvRow.subject_code !== context.subject.code) {
      csvRow.errors.push("Subject code does not match the selected assignment.");
    }

    if (context && csvRow.subject_name !== context.subject.name) {
      csvRow.errors.push("Subject name does not match the selected assignment.");
    }

    if (period && csvRow.grading_period !== period.name) {
      csvRow.errors.push("Grading period does not match the selected period.");
    }

    if (csvRow.grade.trim() === "") {
      csvRow.errors.push("Grade is required.");
    } else if (Number.isNaN(gradeValue)) {
      csvRow.errors.push("Grade must be numeric.");
    } else if (gradeValue < 0 || gradeValue > 100) {
      csvRow.errors.push("Grade must be between 0 and 100.");
    }

    resultRows.push(csvRow);
  }

  const validRows = resultRows.filter((row) => row.errors.length === 0);
  const hasRowErrors = resultRows.some((row) => row.errors.length > 0);

  return {
    expectedHeaders: csvTemplateHeaders,
    rows: resultRows,
    validRows,
    errors: globalErrors,
    canImport: globalErrors.length === 0 && !hasRowErrors
  };
}

export function importCsvGrades({
  user,
  assignmentId,
  gradingPeriodId,
  validation
}: {
  user: User;
  assignmentId: string;
  gradingPeriodId: string;
  validation: CsvValidationResult;
}) {
  if (!validation.canImport) {
    return { ok: false, message: "Resolve validation errors before importing." };
  }

  const saved = saveManualGrades({
    user,
    assignmentId,
    gradingPeriodId,
    entries: validation.validRows.map((row) => ({ student_id: row.student_id, grade: row.grade }))
  });

  const context = getAssignmentContext(assignmentId);
  if (!saved.ok || !context) {
    return saved;
  }

  const historyRecord: GradeImportHistory = {
    id: makeId("import"),
    school_id: context.assignment.school_id,
    teacher_id: context.teacher.id,
    teacher_assignment_id: assignmentId,
    grading_period_id: gradingPeriodId,
    imported_count: saved.savedCount,
    created_at: new Date().toISOString(),
    status: "imported"
  };

  writeStored(IMPORT_HISTORY_KEY, [historyRecord, ...getAllImportHistory()]);
  appendAuditLog(
    createAuditLog({
      school_id: context.assignment.school_id,
      actor_user_id: user.id,
      action: "student_grade.csv_imported",
      entity_type: "grade_import",
      entity_id: historyRecord.id,
      metadata: { imported_count: String(saved.savedCount), teacher_assignment_id: assignmentId, grading_period_id: gradingPeriodId }
    })
  );

  return { ok: true, message: `${saved.savedCount} grade record${saved.savedCount === 1 ? "" : "s"} imported.` };
}

export function getGradesForStudent(user: User | null) {
  const student = students.find((item) => item.user_id === user?.id);

  if (!student) {
    return [];
  }

  return getAllGrades().filter((grade) => grade.student_id === student.id);
}

export function getGradeDisplayRows(grades: StudentGrade[]) {
  return grades.map((grade) => {
    const student = students.find((item) => item.id === grade.student_id);
    const subject = subjects.find((item) => item.id === grade.subject_id);
    const period = gradingPeriods.find((item) => item.id === grade.grading_period_id);
    const schoolYear = schoolYears.find((item) => item.id === grade.school_year_id);
    const section = student ? sections.find((item) => item.id === student.section_id) : undefined;
    const gradeLevel = student ? gradeLevels.find((item) => item.id === student.grade_level_id) : undefined;
    const assignment = teacherAssignments.find((item) => item.id === grade.teacher_assignment_id);
    const teacher = assignment ? teachers.find((item) => item.id === assignment.teacher_id) : undefined;

    return { grade, student, subject, period, schoolYear, section, gradeLevel, teacher };
  });
}

export function getPeriodById(periodId: string): GradingPeriod | undefined {
  return gradingPeriods.find((period) => period.id === periodId);
}

export function getStudentById(studentId: string): Student | undefined {
  return students.find((student) => student.id === studentId);
}

export function getAssignmentsForAdminFilters() {
  return teacherAssignments.map((assignment) => getAssignmentContext(assignment.id)).filter(Boolean) as GradebookContext[];
}
