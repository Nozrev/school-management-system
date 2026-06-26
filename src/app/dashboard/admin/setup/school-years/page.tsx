import { SetupTable } from "@/components/setup/SetupTable";
import { schoolYears } from "@/lib/mock-data";

export default function SchoolYearsPage() {
  return <SetupTable title="School Years" description="Create and manage academic years before sections, grading periods, and enrollment records use them." records={schoolYears} />;
}
