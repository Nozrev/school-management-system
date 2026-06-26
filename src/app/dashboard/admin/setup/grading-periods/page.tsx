import { SetupTable } from "@/components/setup/SetupTable";
import { gradingPeriods } from "@/lib/mock-data";

export default function GradingPeriodsPage() {
  return <SetupTable title="Grading Periods" description="Define grading windows by school year for future grade entry and reporting." records={gradingPeriods} />;
}
