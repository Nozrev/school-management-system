import { SetupTable } from "@/components/setup/SetupTable";
import { curriculum, gradeLevels, schoolYears, subjects } from "@/lib/mock-data";

export default function CurriculumPage() {
  return (
    <SetupTable
      title="Curriculum"
      description="Map grade levels to subjects so future grades and teacher assignments can reference curriculum rows."
      records={curriculum}
      storageKey="sms.curriculum"
      fields={[
        { key: "school_year_id", label: "School year", type: "select", options: schoolYears.map((year) => ({ value: year.id, label: year.name })), defaultValue: schoolYears[0]?.id },
        { key: "grade_level_id", label: "Grade level", type: "select", options: gradeLevels.map((grade) => ({ value: grade.id, label: grade.name })), defaultValue: gradeLevels[0]?.id },
        { key: "subject_id", label: "Subject", type: "select", options: subjects.map((subject) => ({ value: subject.id, label: `${subject.code} - ${subject.name}` })), defaultValue: subjects[0]?.id }
      ]}
    />
  );
}
