import { SetupTable } from "@/components/setup/SetupTable";
import { teacherAssignments } from "@/lib/mock-data";

export default function TeacherAssignmentsPage() {
  return <SetupTable title="Teacher Assignments" description="Connect teachers to school years, sections, subjects, and curriculum records." records={teacherAssignments} />;
}
