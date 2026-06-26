import { SetupTable } from "@/components/setup/SetupTable";
import { gradeLevels } from "@/lib/mock-data";

export default function GradeLevelsPage() {
  return (
    <SetupTable
      title="Grade Levels"
      description="Maintain the grade level catalog used by sections, curriculum, and student applications."
      records={gradeLevels}
      storageKey="sms.gradeLevels"
      fields={[{ key: "sort_order", label: "Sort order", type: "number", defaultValue: 1 }]}
    />
  );
}
