import { SetupTable } from "@/components/setup/SetupTable";
import { subjects } from "@/lib/mock-data";

export default function SubjectsPage() {
  return (
    <SetupTable
      title="Subjects"
      description="Subjects are managed as their own catalog and are not hard-coded into student records."
      records={subjects}
      storageKey="sms.subjects"
      fields={[{ key: "code", label: "Subject code", defaultValue: "NEW" }]}
    />
  );
}
