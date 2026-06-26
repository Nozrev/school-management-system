import { SetupTable } from "@/components/setup/SetupTable";
import { curriculum, schoolYears, sections, subjects, teacherAssignments, teachers } from "@/lib/mock-data";

export default function TeacherAssignmentsPage() {
  return (
    <SetupTable
      title="Teacher Assignments"
      description="Connect teachers to school years, sections, subjects, and curriculum records."
      records={teacherAssignments}
      storageKey="sms.teacherAssignments"
      fields={[
        { key: "school_year_id", label: "School year", type: "select", options: schoolYears.map((year) => ({ value: year.id, label: year.name })), defaultValue: schoolYears[0]?.id },
        { key: "teacher_id", label: "Teacher", type: "select", options: teachers.map((teacher) => ({ value: teacher.id, label: teacher.full_name })), defaultValue: teachers[0]?.id },
        { key: "section_id", label: "Section", type: "select", options: sections.map((section) => ({ value: section.id, label: section.name })), defaultValue: sections[0]?.id },
        { key: "subject_id", label: "Subject", type: "select", options: subjects.map((subject) => ({ value: subject.id, label: `${subject.code} - ${subject.name}` })), defaultValue: subjects[0]?.id },
        { key: "curriculum_id", label: "Curriculum", type: "select", options: curriculum.map((item) => ({ value: item.id, label: item.name })), defaultValue: curriculum[0]?.id }
      ]}
    />
  );
}
