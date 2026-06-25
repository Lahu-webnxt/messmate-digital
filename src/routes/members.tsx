import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Search,
  Filter,
  Plus,
  Phone,
  ChevronLeft,
  ChevronRight,
  ChevronRight as ChevR,
  CalendarDays,
  Check,
  X,
  Minus,
  FileBarChart,
  FileDown,
  MoreVertical,
  CheckCheck,
  Utensils,
  Soup,
  Sandwich,
  Coffee,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { initials, avatarColor, formatDateISO, downloadCSV } from "@/lib/format";

type Member = Database["public"]["Tables"]["members"]["Row"];
type Attendance = Database["public"]["Tables"]["attendance"]["Row"];
type MealPlan = Database["public"]["Enums"]["meal_plan"];
type Status = Database["public"]["Enums"]["attendance_status"];

export const Route = createFileRoute("/members")({
  head: () => ({
    meta: [
      { title: "Members — MessMate" },
      { name: "description", content: "Manage mess members and their daily attendance notebook." },
    ],
  }),
  component: MembersPage,
});

function MembersPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [today, setToday] = useState<Date>(new Date());
  const [viewMeal, setViewMeal] = useState<"breakfast" | "lunch" | "dinner">("breakfast");
  const [viewMonth, setViewMonth] = useState<Date>(() => {
    const d = new Date();
    d.setDate(1);
    return d;
  });
  const [addOpen, setAddOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const { data: members = [] } = useQuery({
    queryKey: ["members"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("members")
        .select("*")
        .order("created_at", { ascending: true });
      if (error) throw error;
      return data as Member[];
    },
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.mobile.toLowerCase().includes(q) ||
        m.room_number.toLowerCase().includes(q) ||
        (m.member_code ?? "").toLowerCase().includes(q),
    );
  }, [members, search]);

  useEffect(() => {
    if (!selectedId && filtered.length > 0) setSelectedId(filtered[0].id);
  }, [filtered, selectedId]);

  const selected = members.find((m) => m.id === selectedId) ?? null;

  // Attendance for selected member (current month + neighbouring data)
  const monthStart = useMemo(() => formatDateISO(viewMonth), [viewMonth]);
  const monthEnd = useMemo(() => {
    const d = new Date(viewMonth);
    d.setMonth(d.getMonth() + 1);
    d.setDate(0);
    return formatDateISO(d);
  }, [viewMonth]);

  const { data: monthAttendance = [] } = useQuery({
    queryKey: ["attendance", selectedId, monthStart, monthEnd],
    enabled: !!selectedId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("attendance")
        .select("*")
        .eq("member_id", selectedId!)
        .gte("date", monthStart)
        .lte("date", monthEnd)
        .order("date", { ascending: true });
      if (error) throw error;
      return data as Attendance[];
    },
  });

  // Lifetime stats
  const { data: allAttendance = [] } = useQuery({
    queryKey: ["attendance-all", selectedId],
    enabled: !!selectedId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("attendance")
        .select("*")
        .eq("member_id", selectedId!);
      if (error) throw error;
      return data as Attendance[];
    },
  });

  const stats = useMemo(() => {
    const breakfastDays = allAttendance.filter((a) => a.breakfast_status === "present").length;
    const lunchDays = allAttendance.filter((a) => a.lunch_status === "present").length;
    const dinnerDays = allAttendance.filter((a) => a.dinner_status === "present").length;
    const total = breakfastDays + lunchDays + dinnerDays;
    const possible = allAttendance.reduce((acc, a) => {
      if (!selected) return acc;
      const plan = selected.meal_plan;
      const isB = ["breakfast", "breakfast_lunch", "breakfast_dinner", "all"].includes(plan);
      const isL = ["lunch", "both", "breakfast_lunch", "all"].includes(plan);
      const isD = ["dinner", "both", "breakfast_dinner", "all"].includes(plan);
      const slots = (isB ? 1 : 0) + (isL ? 1 : 0) + (isD ? 1 : 0);
      const marked =
        (isB && a.breakfast_status !== "not_marked" ? 1 : 0) +
        (isL && a.lunch_status !== "not_marked" ? 1 : 0) +
        (isD && a.dinner_status !== "not_marked" ? 1 : 0);
      return acc + (marked > 0 ? slots : 0);
    }, 0);
    const present = allAttendance.reduce((acc, a) => {
      if (!selected) return acc;
      const plan = selected.meal_plan;
      const isB = ["breakfast", "breakfast_lunch", "breakfast_dinner", "all"].includes(plan);
      const isL = ["lunch", "both", "breakfast_lunch", "all"].includes(plan);
      const isD = ["dinner", "both", "breakfast_dinner", "all"].includes(plan);
      return (
        acc +
        (isB && a.breakfast_status === "present" ? 1 : 0) +
        (isL && a.lunch_status === "present" ? 1 : 0) +
        (isD && a.dinner_status === "present" ? 1 : 0)
      );
    }, 0);
    const pct = possible > 0 ? Math.round((present / possible) * 100) : 0;
    return { breakfastDays, lunchDays, dinnerDays, total, pct };
  }, [allAttendance, selected]);

  // Build month rows
  const monthRows = useMemo(() => {
    const rows: { date: Date; iso: string; record?: Attendance }[] = [];
    const d = new Date(viewMonth);
    d.setDate(1);
    const m = d.getMonth();
    while (d.getMonth() === m) {
      const iso = formatDateISO(d);
      rows.push({
        date: new Date(d),
        iso,
        record: monthAttendance.find((a) => a.date === iso),
      });
      d.setDate(d.getDate() + 1);
    }
    return rows;
  }, [viewMonth, monthAttendance]);

  const setMark = useMutation({
    mutationFn: async (vars: {
      memberId: string;
      date: string;
      field: "breakfast_status" | "lunch_status" | "dinner_status";
      value: Status;
    }) => {
      const payload: Database["public"]["Tables"]["attendance"]["Insert"] = {
        member_id: vars.memberId,
        date: vars.date,
        updated_at: new Date().toISOString(),
        ...(vars.field === "breakfast_status"
          ? { breakfast_status: vars.value }
          : vars.field === "lunch_status"
            ? { lunch_status: vars.value }
            : { dinner_status: vars.value }),
      };
      const { error } = await supabase
        .from("attendance")
        .upsert(payload, { onConflict: "member_id,date" });
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["attendance"] });
      qc.invalidateQueries({ queryKey: ["attendance-all"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const markAllPresent = useMutation({
    mutationFn: async () => {
      const iso = formatDateISO(today);
      const rows = members.map((m) => ({
        member_id: m.id,
        date: iso,
        breakfast_status: (["breakfast", "breakfast_lunch", "breakfast_dinner", "all"].includes(
          m.meal_plan,
        )
          ? "present"
          : "not_marked") as Status,
        lunch_status: (["lunch", "both", "breakfast_lunch", "all"].includes(m.meal_plan)
          ? "present"
          : "not_marked") as Status,
        dinner_status: (["dinner", "both", "breakfast_dinner", "all"].includes(m.meal_plan)
          ? "present"
          : "not_marked") as Status,
        updated_at: new Date().toISOString(),
      }));
      const { error } = await supabase
        .from("attendance")
        .upsert(rows, { onConflict: "member_id,date" });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("All members marked present for today");
      qc.invalidateQueries({ queryKey: ["attendance"] });
      qc.invalidateQueries({ queryKey: ["attendance-all"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const exportPDF = () => {
    if (!selected) return;
    window.print();
  };

  const exportCSV = () => {
    if (!selected) return;
    const rows: (string | number)[][] = [
      ["Date", "Day", "Breakfast", "Lunch", "Dinner", "Remarks"],
    ];
    monthRows.forEach((r) => {
      rows.push([
        r.date.toLocaleDateString("en-GB"),
        r.date.toLocaleDateString("en-US", { weekday: "short" }),
        r.record?.breakfast_status ?? "not_marked",
        r.record?.lunch_status ?? "not_marked",
        r.record?.dinner_status ?? "not_marked",
        r.record?.remarks ?? "",
      ]);
    });
    downloadCSV(`${selected.name}-${monthStart}.csv`, rows);
  };

  return (
    <div className="flex h-[calc(100vh-0px)] min-h-screen flex-col">
      {/* Header */}
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-card px-4 py-4 sm:px-6 lg:flex lg:flex-wrap">
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-bold tracking-tight">Members</h1>
          <p className="text-sm text-muted-foreground">Manage members and their attendance</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 lg:ml-auto">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="gap-2">
                <CalendarDays className="h-4 w-4" />
                {today.toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
                <ChevR className="h-3.5 w-3.5 opacity-60" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar mode="single" selected={today} onSelect={(d) => d && setToday(d)} />
            </PopoverContent>
          </Popover>

          <Tabs
            value={viewMeal}
            onValueChange={(v) => setViewMeal(v as "breakfast" | "lunch" | "dinner")}
          >
            <TabsList className="bg-muted">
              <TabsTrigger
                value="breakfast"
                className="gap-1.5 data-[state=active]:text-[oklch(var(--breakfast))]"
              >
                <Coffee className="h-4 w-4" />
                Breakfast
              </TabsTrigger>
              <TabsTrigger
                value="lunch"
                className="gap-1.5 data-[state=active]:text-[oklch(var(--lunch))]"
              >
                <Soup className="h-4 w-4" />
                Lunch
              </TabsTrigger>
              <TabsTrigger
                value="dinner"
                className="gap-1.5 data-[state=active]:text-[oklch(var(--dinner))]"
              >
                <Sandwich className="h-4 w-4" />
                Dinner
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <Button
            onClick={() => markAllPresent.mutate()}
            disabled={markAllPresent.isPending}
            className="gap-2 bg-success text-success-foreground hover:bg-success/90"
          >
            <CheckCheck className="h-4 w-4" /> Mark All Present
          </Button>
          <Button variant="outline" size="icon">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </header>

      <div className="grid flex-1 min-h-0 grid-cols-1 gap-4 p-4 sm:p-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        {/* LEFT: members list */}
        <section className="flex min-h-0 flex-col rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, mobile or room no..."
                className="h-10 pl-9"
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
            <Button onClick={() => setAddOpen(true)} className="gap-1.5">
              <Plus className="h-4 w-4" />
              Add
            </Button>
          </div>

          <div className="mt-3 text-xs font-medium text-muted-foreground">
            Total Members: <span className="text-foreground">{members.length}</span>
          </div>

          <ScrollArea className="mt-3 -mx-2 flex-1 px-2">
            <ul className="flex flex-col gap-2 pb-2">
              {filtered.map((m) => {
                const active = m.id === selectedId;
                return (
                  <li key={m.id}>
                    <button
                      onClick={() => setSelectedId(m.id)}
                      className={cn(
                        "grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-transparent p-3 text-left transition-all",
                        active ? "border-primary/40 bg-accent shadow-sm" : "hover:bg-muted/60",
                      )}
                    >
                      <Avatar className="h-10 w-10 shrink-0">
                        <AvatarFallback className={cn("text-xs font-semibold", avatarColor(m.id))}>
                          {initials(m.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold">{m.name}</div>
                        <div className="truncate text-xs text-muted-foreground">
                          {m.mobile} <span className="mx-1.5 opacity-50">•</span> {m.room_number}
                        </div>
                      </div>
                      <ChevronRight
                        className={cn(
                          "h-4 w-4 shrink-0 transition-colors",
                          active ? "text-primary" : "text-muted-foreground/40",
                        )}
                      />
                    </button>
                  </li>
                );
              })}
              {filtered.length === 0 && (
                <li className="px-2 py-8 text-center text-sm text-muted-foreground">
                  No members found.
                </li>
              )}
            </ul>
          </ScrollArea>
        </section>

        {/* RIGHT: member detail */}
        <section className="relative flex min-h-0 flex-col rounded-2xl border border-border bg-[var(--notebook)] shadow-sm pl-8">
          <div className="notebook-rings absolute inset-y-0 left-0 w-8 z-20 pointer-events-none" />
          {selected ? (
            <>
              {/* Header */}
              <div className="grid grid-cols-1 gap-4 border-b border-border p-5 lg:grid-cols-[minmax(0,1fr)_auto]">
                <div className="flex min-w-0 items-start gap-4">
                  <Avatar className="h-14 w-14 shrink-0">
                    <AvatarFallback className={cn("text-base font-bold", avatarColor(selected.id))}>
                      {initials(selected.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="truncate text-xl font-bold">{selected.name}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5" />
                        {selected.mobile}
                      </span>
                      <span>Room No. {selected.room_number}</span>
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      Member Since:{" "}
                      {new Date(selected.join_date).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                      <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-foreground">
                        <Utensils className="h-3 w-3" /> {selected.meal_plan}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                  <StatCard
                    label="Breakfast"
                    value={stats.breakfastDays}
                    accent="text-[oklch(var(--breakfast))]"
                    bg="bg-yellow-50"
                  />
                  <StatCard
                    label="Lunch"
                    value={stats.lunchDays}
                    accent="text-[oklch(var(--lunch))]"
                    bg="bg-orange-50"
                  />
                  <StatCard
                    label="Dinner"
                    value={stats.dinnerDays}
                    accent="text-[oklch(var(--dinner))]"
                    bg="bg-blue-50"
                  />
                  <StatCard
                    label="Total Meals"
                    value={stats.total}
                    accent="text-emerald-700"
                    bg="bg-emerald-50"
                  />
                  <StatCard
                    label="Attendance"
                    value={`${stats.pct}%`}
                    accent="text-amber-700"
                    bg="bg-amber-50"
                  />
                </div>
              </div>

              {/* Month nav */}
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    const d = new Date(viewMonth);
                    d.setMonth(d.getMonth() - 1);
                    setViewMonth(d);
                  }}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <div className="text-sm font-semibold">
                  {viewMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    const d = new Date(viewMonth);
                    d.setMonth(d.getMonth() + 1);
                    setViewMonth(d);
                  }}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              {/* Notebook table */}
              <div className="relative min-h-0 flex-1 overflow-hidden">
                <ScrollArea className="h-full">
                  <div className="notebook-paper pl-4 pr-4 pb-6">
                    <div className="sticky top-0 z-10 grid grid-cols-[120px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)] border-b border-border bg-card/95 py-2.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground backdrop-blur">
                      <div>Date</div>
                      <div className="inline-flex items-center gap-1.5 text-[oklch(var(--breakfast))]">
                        <Coffee className="h-3.5 w-3.5" />
                        Breakfast
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-[oklch(var(--lunch))]">
                        <Soup className="h-3.5 w-3.5" />
                        Lunch
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-[oklch(var(--dinner))]">
                        <Sandwich className="h-3.5 w-3.5" />
                        Dinner
                      </div>
                      <div>Remarks</div>
                    </div>
                    {monthRows.map((row) => {
                      const isSun = row.date.getDay() === 0;
                      const breakfastEnabled = [
                        "breakfast",
                        "breakfast_lunch",
                        "breakfast_dinner",
                        "all",
                      ].includes(selected.meal_plan);
                      const lunchEnabled = ["lunch", "both", "breakfast_lunch", "all"].includes(
                        selected.meal_plan,
                      );
                      const dinnerEnabled = ["dinner", "both", "breakfast_dinner", "all"].includes(
                        selected.meal_plan,
                      );
                      return (
                        <div
                          key={row.iso}
                          className="grid grid-cols-[120px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)] items-center border-b border-[oklch(var(--notebook-line))] py-2 text-sm"
                        >
                          <div className={cn("font-medium", isSun && "text-muted-foreground")}>
                            {row.date.toLocaleDateString("en-GB", {
                              day: "2-digit",
                              month: "short",
                            })}
                            , {row.date.toLocaleDateString("en-US", { weekday: "short" })}
                          </div>
                          <StatusCell
                            status={
                              breakfastEnabled
                                ? (row.record?.breakfast_status ?? "not_marked")
                                : "not_marked"
                            }
                            disabled={!breakfastEnabled}
                            onChange={(v) =>
                              setMark.mutate({
                                memberId: selected.id,
                                date: row.iso,
                                field: "breakfast_status",
                                value: v,
                              })
                            }
                            weeklyOff={isSun && !breakfastEnabled}
                          />
                          <StatusCell
                            status={
                              lunchEnabled
                                ? (row.record?.lunch_status ?? "not_marked")
                                : "not_marked"
                            }
                            disabled={!lunchEnabled}
                            onChange={(v) =>
                              setMark.mutate({
                                memberId: selected.id,
                                date: row.iso,
                                field: "lunch_status",
                                value: v,
                              })
                            }
                            weeklyOff={isSun && !lunchEnabled}
                          />
                          <StatusCell
                            status={
                              dinnerEnabled
                                ? (row.record?.dinner_status ?? "not_marked")
                                : "not_marked"
                            }
                            disabled={!dinnerEnabled}
                            onChange={(v) =>
                              setMark.mutate({
                                memberId: selected.id,
                                date: row.iso,
                                field: "dinner_status",
                                value: v,
                              })
                            }
                            weeklyOff={isSun && !dinnerEnabled}
                          />
                          <div className="truncate text-xs text-muted-foreground">
                            {isSun && !row.record ? "Weekly Off" : (row.record?.remarks ?? "—")}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </div>

              {/* Footer legend + actions */}
              <div className="grid grid-cols-1 items-center gap-3 border-t border-border p-4 lg:grid-cols-[minmax(0,1fr)_auto]">
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <Legend color="bg-success" label="Present" />
                  <Legend color="bg-destructive" label="Absent" />
                  <Legend color="bg-muted-foreground/30" label="Not Applicable" />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button variant="outline" className="gap-2" onClick={() => setSummaryOpen(true)}>
                    <FileBarChart className="h-4 w-4" /> View Monthly Summary
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={exportCSV}>
                    <FileDown className="h-4 w-4" /> Export CSV
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={exportPDF}>
                    <FileDown className="h-4 w-4" /> Export PDF
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="grid flex-1 place-items-center text-sm text-muted-foreground">
              Select a member
            </div>
          )}
        </section>
      </div>

      <AddMemberDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        onCreated={() => qc.invalidateQueries({ queryKey: ["members"] })}
        members={members}
      />
      <MonthlySummaryDialog
        open={summaryOpen}
        onOpenChange={setSummaryOpen}
        member={selected}
        rows={monthRows}
        stats={stats}
      />
    </div>
  );
}

function StatCard({
  label,
  value,
  accent,
  bg,
}: {
  label: string;
  value: string | number;
  accent: string;
  bg: string;
}) {
  return (
    <div className={cn("rounded-xl border border-border px-3 py-2 text-center", bg)}>
      <div className={cn("text-2xl font-bold leading-tight", accent)}>{value}</div>
      <div className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn("inline-block h-2.5 w-2.5 rounded-full", color)} />
      {label}
    </span>
  );
}

function StatusCell({
  status,
  disabled,
  weeklyOff,
  onChange,
}: {
  status: Status;
  disabled?: boolean;
  weeklyOff?: boolean;
  onChange: (v: Status) => void;
}) {
  if (disabled) {
    return <div className="text-xs text-muted-foreground">{weeklyOff ? "—" : "N/A"}</div>;
  }
  const next: Status =
    status === "not_marked" ? "present" : status === "present" ? "absent" : "not_marked";
  return (
    <button
      onClick={() => onChange(next)}
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-all",
        status === "present" && "border-success/30 bg-success/10 text-success",
        status === "absent" && "border-destructive/30 bg-destructive/10 text-destructive",
        status === "not_marked" &&
        "border-dashed border-muted-foreground/30 bg-transparent text-muted-foreground hover:bg-muted",
      )}
    >
      {status === "present" && (
        <>
          <Check className="h-3.5 w-3.5" />
          Present
        </>
      )}
      {status === "absent" && (
        <>
          <X className="h-3.5 w-3.5" />
          Absent
        </>
      )}
      {status === "not_marked" && (
        <>
          <Minus className="h-3.5 w-3.5" />
          Mark
        </>
      )}
    </button>
  );
}

const ALL_ROOMS = [
  "A-101", "A-102", "A-103", "A-104", "A-105", "A-106", "A-107", "A-108", "A-109", "A-110", "A-111", "A-112",
  "B-101", "B-102", "B-103", "B-104", "B-105", "B-106", "B-107", "B-108", "B-109", "B-110", "B-111", "B-112"
];

function AddMemberDialog({
  open,
  onOpenChange,
  onCreated,
  members,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onCreated: () => void;
  members: Member[];
}) {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    room_number: "",
    meal_plan: "" as unknown as MealPlan,
    aadhar_number: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    mobile: "",
    room_number: "",
    meal_plan: "",
    aadhar_number: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) {
      setForm({ name: "", mobile: "", room_number: "", meal_plan: "" as unknown as MealPlan, aadhar_number: "" });
      setErrors({ name: "", mobile: "", room_number: "", meal_plan: "", aadhar_number: "" });
    }
  }, [open]);

  // Compute available rooms (filter out occupied rooms)
  const availableRooms = useMemo(() => {
    const occupied = members.map((m) => m.room_number);
    return ALL_ROOMS.filter((r) => !occupied.includes(r));
  }, [members]);

  const save = async () => {
    const newErrors = {
      name: !form.name.trim() ? "Name is required" : "",
      mobile: !form.mobile.trim()
        ? "Mobile number is required"
        : !/^\d{10}$/.test(form.mobile.trim())
          ? "Mobile number must be exactly 10 digits"
          : "",
      room_number: !form.room_number.trim() ? "Room number is required" : "",
      meal_plan: !form.meal_plan ? "Meal plan is required" : "",
      aadhar_number: !form.aadhar_number.trim()
        ? "Aadhar card number is required"
        : !/^\d{12}$/.test(form.aadhar_number.trim())
          ? "Aadhar card number must be exactly 12 digits"
          : "",
    };

    setErrors(newErrors);

    if (newErrors.name || newErrors.mobile || newErrors.room_number || newErrors.meal_plan || newErrors.aadhar_number) {
      toast.error("Please fill in all required fields correctly");
      return;
    }

    setSaving(true);
    const { error } = await supabase.from("members").insert({
      name: form.name.trim(),
      mobile: form.mobile.trim(),
      room_number: form.room_number.trim(),
      meal_plan: form.meal_plan,
      aadhar_number: form.aadhar_number.trim() || null,
    });
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Member added");
    onCreated();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Member</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label className={cn(errors.name && "text-destructive")}>Name</Label>
            <Input
              value={form.name}
              onChange={(e) => {
                const val = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                setForm({ ...form, name: val });
                if (errors.name) setErrors({ ...errors, name: "" });
              }}
              className={cn(errors.name && "border-destructive focus-visible:ring-destructive")}
            />
            {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label className={cn(errors.mobile && "text-destructive")}>Mobile</Label>
              <Input
                value={form.mobile}
                maxLength={10}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                  setForm({ ...form, mobile: val });
                  if (errors.mobile) setErrors({ ...errors, mobile: "" });
                }}
                className={cn(errors.mobile && "border-destructive focus-visible:ring-destructive")}
              />
              {errors.mobile && <p className="text-xs text-destructive">{errors.mobile}</p>}
            </div>
            <div className="grid gap-2">
              <Label className={cn(errors.room_number && "text-destructive")}>Room No.</Label>
              <Select
                value={form.room_number}
                onValueChange={(v) => {
                  setForm({ ...form, room_number: v });
                  if (errors.room_number) setErrors({ ...errors, room_number: "" });
                }}
              >
                <SelectTrigger className={cn(errors.room_number && "border-destructive focus:ring-destructive")}>
                  <SelectValue placeholder="Select room" />
                </SelectTrigger>
                <SelectContent>
                  {availableRooms.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.room_number && <p className="text-xs text-destructive">{errors.room_number}</p>}
            </div>
          </div>
          <div className="grid gap-2">
            <Label className={cn(errors.aadhar_number && "text-destructive")}>Aadhar Card Number</Label>
            <Input
              value={form.aadhar_number}
              maxLength={12}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "").slice(0, 12);
                setForm({ ...form, aadhar_number: val });
                if (errors.aadhar_number) setErrors({ ...errors, aadhar_number: "" });
              }}
              className={cn(errors.aadhar_number && "border-destructive focus-visible:ring-destructive")}
            />
            {errors.aadhar_number && <p className="text-xs text-destructive">{errors.aadhar_number}</p>}
          </div>
          <div className="grid gap-2">
            <Label className={cn(errors.meal_plan && "text-destructive")}>Meal Plan</Label>
            <Select
              value={form.meal_plan || ""}
              onValueChange={(v) => {
                setForm({ ...form, meal_plan: v as MealPlan });
                if (errors.meal_plan) setErrors({ ...errors, meal_plan: "" });
              }}
            >
              <SelectTrigger className={cn(errors.meal_plan && "border-destructive focus:ring-destructive")}>
                <SelectValue placeholder="Select meal plan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="breakfast">Breakfast only</SelectItem>
                <SelectItem value="lunch">Lunch only</SelectItem>
                <SelectItem value="dinner">Dinner only</SelectItem>
                <SelectItem value="both">Both (Lunch & Dinner)</SelectItem>
                <SelectItem value="breakfast_lunch">Breakfast & Lunch</SelectItem>
                <SelectItem value="breakfast_dinner">Breakfast & Dinner</SelectItem>
                <SelectItem value="all">All (Breakfast, Lunch & Dinner)</SelectItem>
              </SelectContent>
            </Select>
            {errors.meal_plan && <p className="text-xs text-destructive">{errors.meal_plan}</p>}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={save} disabled={saving}>
            {saving ? "Saving..." : "Add Member"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function MonthlySummaryDialog({
  open,
  onOpenChange,
  member,
  rows,
  stats,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  member: Member | null;
  rows: { date: Date; iso: string; record?: Attendance }[];
  stats: {
    breakfastDays: number;
    lunchDays: number;
    dinnerDays: number;
    total: number;
    pct: number;
  };
}) {
  if (!member) return null;
  const breakfastPresent = rows.filter((r) => r.record?.breakfast_status === "present").length;
  const breakfastAbsent = rows.filter((r) => r.record?.breakfast_status === "absent").length;
  const lunchPresent = rows.filter((r) => r.record?.lunch_status === "present").length;
  const lunchAbsent = rows.filter((r) => r.record?.lunch_status === "absent").length;
  const dinnerPresent = rows.filter((r) => r.record?.dinner_status === "present").length;
  const dinnerAbsent = rows.filter((r) => r.record?.dinner_status === "absent").length;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{member.name} — Monthly Summary</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-3 gap-3 py-2 text-sm">
          <div className="rounded-lg border border-border p-3">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              Breakfast (this month)
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-success">{breakfastPresent}</span>
              <span className="text-xs text-muted-foreground">present</span>
            </div>
            <div className="text-xs text-destructive">{breakfastAbsent} absent</div>
          </div>
          <div className="rounded-lg border border-border p-3">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              Lunch (this month)
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-success">{lunchPresent}</span>
              <span className="text-xs text-muted-foreground">present</span>
            </div>
            <div className="text-xs text-destructive">{lunchAbsent} absent</div>
          </div>
          <div className="rounded-lg border border-border p-3">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              Dinner (this month)
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-success">{dinnerPresent}</span>
              <span className="text-xs text-muted-foreground">present</span>
            </div>
            <div className="text-xs text-destructive">{dinnerAbsent} absent</div>
          </div>
          <div className="col-span-3 grid grid-cols-4 gap-3">
            <div className="rounded-lg bg-muted/60 p-3 text-center">
              <div className="text-xl font-bold">{stats.breakfastDays}</div>
              <div className="text-[11px] uppercase text-muted-foreground">Lifetime Breakfast</div>
            </div>
            <div className="rounded-lg bg-muted/60 p-3 text-center">
              <div className="text-xl font-bold">{stats.lunchDays}</div>
              <div className="text-[11px] uppercase text-muted-foreground">Lifetime Lunch</div>
            </div>
            <div className="rounded-lg bg-muted/60 p-3 text-center">
              <div className="text-xl font-bold">{stats.dinnerDays}</div>
              <div className="text-[11px] uppercase text-muted-foreground">Lifetime Dinner</div>
            </div>
            <div className="rounded-lg bg-muted/60 p-3 text-center">
              <div className="text-xl font-bold">{stats.pct}%</div>
              <div className="text-[11px] uppercase text-muted-foreground">Attendance</div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
