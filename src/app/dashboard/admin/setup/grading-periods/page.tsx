import { SetupTable } from "@/components/setup/SetupTable";
import { gradingPeriods, schoolYears } from "@/lib/mock-data";

export default function GradingPeriodsPage() {
  return (
    <SetupTable
      title="Grading Periods"
      description="Define grading windows by school year for future grade entry and reporting."
      records={gradingPeriods}
      storageKey="sms.gradingPeriods"
      fields={[
        { key: "school_year_id", label: "School year", type: "select", options: schoolYears.map((year) => ({ value: year.id, label: year.name })), defaultValue: schoolYears[0]?.id },
        { key: "sort_order", label: "Sort order", type: "number", defaultValue: 1 },
        { key: "is_open", label: "Open for grade encoding", type: "checkbox", defaultValue: false }
      ]}
    />
  );
}
