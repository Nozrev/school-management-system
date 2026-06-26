import { SetupTable } from "@/components/setup/SetupTable";
import { gradeLevels, schoolYears, sections, teachers } from "@/lib/mock-data";

export default function SectionsPage() {
  return (
    <SetupTable
      title="Sections"
      description="Prepare section records that later connect students, advisers, grade levels, and school years."
      records={sections}
      storageKey="sms.sections"
      fields={[
        { key: "school_year_id", label: "School year", type: "select", options: schoolYears.map((year) => ({ value: year.id, label: year.name })), defaultValue: schoolYears[0]?.id },
        { key: "grade_level_id", label: "Grade level", type: "select", options: gradeLevels.map((grade) => ({ value: grade.id, label: grade.name })), defaultValue: gradeLevels[0]?.id },
        { key: "adviser_teacher_id", label: "Adviser", type: "select", options: [{ value: "", label: "No adviser" }, ...teachers.map((teacher) => ({ value: teacher.id, label: teacher.full_name }))], defaultValue: "" }
      ]}
    />
  );
}
