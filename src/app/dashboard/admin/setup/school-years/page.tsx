import { SetupTable } from "@/components/setup/SetupTable";
import { schoolYears } from "@/lib/mock-data";

export default function SchoolYearsPage() {
  return (
    <SetupTable
      title="School Years"
      description="Create and manage academic years before sections, grading periods, and enrollment records use them."
      records={schoolYears}
      storageKey="sms.schoolYears"
      fields={[
        { key: "starts_on", label: "Start date", type: "date" },
        { key: "ends_on", label: "End date", type: "date" }
      ]}
    />
  );
}
