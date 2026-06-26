import { SetupTable } from "@/components/setup/SetupTable";
import { curriculum } from "@/lib/mock-data";

export default function CurriculumPage() {
  return <SetupTable title="Curriculum" description="Map grade levels to subjects so future grades and teacher assignments can reference curriculum rows." records={curriculum} />;
}
