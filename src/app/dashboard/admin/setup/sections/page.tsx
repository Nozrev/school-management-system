import { SetupTable } from "@/components/setup/SetupTable";
import { sections } from "@/lib/mock-data";

export default function SectionsPage() {
  return <SetupTable title="Sections" description="Prepare section records that later connect students, advisers, grade levels, and school years." records={sections} />;
}
