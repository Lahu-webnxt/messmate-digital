import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/attendance")({
  head: () => ({ meta: [{ title: "Attendance — MessMate" }] }),
  component: AttendancePage,
});

function AttendancePage() {
  return (
    <div className="p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Attendance</h1>
        <p className="text-sm text-muted-foreground">
          Daily attendance is marked directly from each member's notebook.
        </p>
      </header>
      <div className="grid place-items-center rounded-2xl border border-dashed border-border bg-card p-12 text-center shadow-sm">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-accent text-accent-foreground">
          <ClipboardCheck className="h-6 w-6" />
        </div>
        <p className="mt-4 max-w-md text-sm text-muted-foreground">
          Open Members to search a member and tap the Lunch / Dinner cell to mark Present, Absent or
          leave unmarked. Use "Mark All Present" for bulk action.
        </p>
        <Button asChild className="mt-5 gap-2">
          <Link to="/members">
            Open Members <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
