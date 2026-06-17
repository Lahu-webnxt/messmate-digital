import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { FileDown } from "lucide-react";
import { downloadCSV } from "@/lib/format";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Reports — MessMate" }] }),
  component: ReportsPage,
});

function ReportsPage() {
  type AttendanceRow = {
    date: string;
    breakfast_status: string;
    lunch_status: string;
    dinner_status: string;
    remarks: string | null;
    members: { name: string; room_number: string; meal_plan: string } | null;
  };

  const { data: rows = [] } = useQuery<AttendanceRow[]>({
    queryKey: ["report", "all"],
    queryFn: async () => {
      const { data } = await supabase
        .from("attendance")
        .select(
          "date, breakfast_status, lunch_status, dinner_status, remarks, members(name, room_number, meal_plan)",
        )
        .order("date", { ascending: false })
        .limit(200);
      return data ?? [];
    },
  });

  const exportAll = () => {
    const csv: (string | number)[][] = [
      ["Date", "Member", "Room", "Plan", "Breakfast", "Lunch", "Dinner", "Remarks"],
    ];
    rows.forEach((r) => {
      csv.push([
        r.date,
        r.members?.name ?? "",
        r.members?.room_number ?? "",
        r.members?.meal_plan ?? "",
        r.breakfast_status,
        r.lunch_status,
        r.dinner_status,
        r.remarks ?? "",
      ]);
    });
    downloadCSV(`messmate-report-${new Date().toISOString().slice(0, 10)}.csv`, csv);
  };

  return (
    <div className="p-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Reports</h1>
          <p className="text-sm text-muted-foreground">
            Recent attendance entries across all members
          </p>
        </div>
        <Button onClick={exportAll} className="gap-2">
          <FileDown className="h-4 w-4" /> Export CSV
        </Button>
      </header>
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Member</th>
              <th className="px-4 py-3 text-left">Room</th>
              <th className="px-4 py-3 text-left">Breakfast</th>
              <th className="px-4 py-3 text-left">Lunch</th>
              <th className="px-4 py-3 text-left">Dinner</th>
              <th className="px-4 py-3 text-left">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-border">
                <td className="px-4 py-2.5 font-medium">
                  {new Date(r.date).toLocaleDateString("en-GB")}
                </td>
                <td className="px-4 py-2.5">{r.members?.name}</td>
                <td className="px-4 py-2.5 text-muted-foreground">{r.members?.room_number}</td>
                <td className="px-4 py-2.5 capitalize">{r.breakfast_status.replace("_", " ")}</td>
                <td className="px-4 py-2.5 capitalize">{r.lunch_status.replace("_", " ")}</td>
                <td className="px-4 py-2.5 capitalize">{r.dinner_status.replace("_", " ")}</td>
                <td className="px-4 py-2.5 text-muted-foreground">{r.remarks ?? "—"}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-sm text-muted-foreground">
                  No attendance records yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
