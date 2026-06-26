import { PageHeader } from "@/components/ui/PageHeader";
import { teacherAssignments } from "@/lib/mock-data";
import { StatusBadge } from "@/components/ui/StatusBadge";

export default function TeacherDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Teacher Dashboard" description="Teacher assignments are separated from curriculum, sections, and subjects so grading can be added cleanly later." />
      <div className="rounded-md border border-slate-200 bg-white">
        {teacherAssignments.map((assignment) => (
          <div key={assignment.id} className="flex flex-col gap-2 border-b border-slate-100 p-5 last:border-b-0 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-semibold text-ink">{assignment.name}</p>
              <p className="text-sm text-slate-600">{assignment.description}</p>
            </div>
            <StatusBadge status={assignment.status} />
          </div>
        ))}
      </div>
    </div>
  );
}
