import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  FileText,
  DollarSign,
  Coffee,
  Soup,
  Sandwich,
  MessageSquare,
  Send,
  Loader2,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Search,
  Check,
  X,
  CreditCard,
  TrendingUp,
  HelpCircle,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/billing")({
  head: () => ({ meta: [{ title: "Billing — MessMate" }] }),
  component: BillingPage,
});

function BillingPage() {
  const qc = useQueryClient();
  const [selectedMonth, setSelectedMonth] = useState<Date>(() => {
    const d = new Date();
    return d;
  });
  const [search, setSearch] = useState("");

  // Rates in localStorage (default to standard values)
  const [breakfastRate, setBreakfastRate] = useState<number>(() => {
    return Number(localStorage.getItem("rate_breakfast") ?? "50");
  });
  const [lunchRate, setLunchRate] = useState<number>(() => {
    return Number(localStorage.getItem("rate_lunch") ?? "80");
  });
  const [dinnerRate, setDinnerRate] = useState<number>(() => {
    return Number(localStorage.getItem("rate_dinner") ?? "80");
  });

  const saveRates = () => {
    localStorage.setItem("rate_breakfast", String(breakfastRate));
    localStorage.setItem("rate_lunch", String(lunchRate));
    localStorage.setItem("rate_dinner", String(dinnerRate));
    toast.success("Rates saved successfully!");
  };

  const selectedMonthStr = useMemo(() => {
    const y = selectedMonth.getFullYear();
    const m = String(selectedMonth.getMonth() + 1).padStart(2, "0");
    return `${y}-${m}`;
  }, [selectedMonth]);

  const monthLabel = useMemo(() => {
    return selectedMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }, [selectedMonth]);

  // Query bills for selected month
  const {
    data: bills = [],
    error: queryError,
    isLoading,
    refetch: refetchBills,
  } = useQuery({
    queryKey: ["bills", selectedMonthStr],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("bills")
        .select("*, members(name, room_number, mobile)")
        .eq("month", selectedMonthStr);
      if (error) throw error;
      return data ?? [];
    },
  });

  // Filter bills
  const filteredBills = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return bills;
    return bills.filter(
      (b: any) =>
        (b.members?.name ?? "").toLowerCase().includes(q) ||
        (b.members?.room_number ?? "").toLowerCase().includes(q) ||
        b.status.toLowerCase().includes(q),
    );
  }, [bills, search]);

  // Aggregated Stats
  const stats = useMemo(() => {
    let totalGenerated = 0;
    let totalPaid = 0;
    let paidCount = 0;
    let unpaidCount = 0;

    bills.forEach((b: any) => {
      const amt = Number(b.total_amount);
      totalGenerated += amt;
      if (b.status === "paid") {
        totalPaid += amt;
        paidCount++;
      } else {
        unpaidCount++;
      }
    });

    const totalUnpaid = totalGenerated - totalPaid;
    return {
      totalGenerated,
      totalPaid,
      totalUnpaid,
      paidCount,
      unpaidCount,
      count: bills.length,
    };
  }, [bills]);

  // Generate Bills Mutation
  const generateBills = useMutation({
    mutationFn: async () => {
      // 1. Fetch all members
      const { data: members, error: mError } = await supabase.from("members").select("*");
      if (mError) throw mError;

      if (!members || members.length === 0) {
        throw new Error("No members found. Add members first.");
      }

      // 2. Fetch all attendance for the month
      const start = `${selectedMonthStr}-01`;
      const parts = selectedMonthStr.split("-");
      const year = parseInt(parts[0]);
      const month = parseInt(parts[1]);
      const lastDay = new Date(year, month, 0).getDate();
      const end = `${selectedMonthStr}-${String(lastDay).padStart(2, "0")}`;

      const { data: attendance, error: aError } = await supabase
        .from("attendance")
        .select("*")
        .gte("date", start)
        .lte("date", end);
      if (aError) throw aError;

      // 3. Construct bill payload
      const billsPayload = members.map((m) => {
        const mAttendance = (attendance ?? []).filter((a) => a.member_id === m.id);
        const breakfast_days = mAttendance.filter((a) => a.breakfast_status === "present").length;
        const lunch_days = mAttendance.filter((a) => a.lunch_status === "present").length;
        const dinner_days = mAttendance.filter((a) => a.dinner_status === "present").length;

        const total_amount =
          breakfast_days * breakfastRate + lunch_days * lunchRate + dinner_days * dinnerRate;

        // Keep existing status if bill exists, otherwise unpaid
        const existingBill = bills.find((b: any) => b.member_id === m.id);
        const status = existingBill ? existingBill.status : "unpaid";

        return {
          member_id: m.id,
          month: selectedMonthStr,
          breakfast_days,
          lunch_days,
          dinner_days,
          breakfast_rate: breakfastRate,
          lunch_rate: lunchRate,
          dinner_rate: dinnerRate,
          total_amount,
          status,
          updated_at: new Date().toISOString(),
        };
      });

      // 4. Upsert bills
      const { error: bError } = await supabase
        .from("bills")
        .upsert(billsPayload, { onConflict: "member_id,month" });
      if (bError) throw bError;
    },
    onSuccess: () => {
      toast.success(`Bills generated successfully for ${monthLabel}!`);
      qc.invalidateQueries({ queryKey: ["bills"] });
    },
    onError: (err: any) => {
      if (err.message?.includes('relation "public.bills" does not exist')) {
        toast.error(
          "Database table 'bills' not found. Please verify you ran the Supabase SQL migration.",
        );
      } else {
        toast.error("Error generating bills: " + err.message);
      }
    },
  });

  // Toggle Paid Status Mutation
  const toggleStatus = useMutation({
    mutationFn: async (vars: { id: string; currentStatus: string }) => {
      const nextStatus = vars.currentStatus === "paid" ? "unpaid" : "paid";
      const { error } = await supabase
        .from("bills")
        .update({ status: nextStatus, updated_at: new Date().toISOString() })
        .eq("id", vars.id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Payment status updated!");
      qc.invalidateQueries({ queryKey: ["bills"] });
    },
    onError: (err: any) => toast.error(err.message),
  });

  // WhatsApp Alert Link generator
  const sendWhatsApp = (bill: any) => {
    const name = bill.members?.name ?? "Member";
    const mobile = bill.members?.mobile ?? "";
    const total = Number(bill.total_amount);
    const bCount = bill.breakfast_days;
    const lCount = bill.lunch_days;
    const dCount = bill.dinner_days;

    let phone = mobile.replace(/\D/g, "");
    if (phone.length === 10) {
      phone = "91" + phone; // Default to India country code
    }

    if (!phone) {
      toast.error("Invalid mobile number.");
      return;
    }

    const msg = `Dear ${name}, your Mess Bill for ${monthLabel} is Rs. ${total}/-.\n\nSummary of days present:\n- Breakfast: ${bCount} days\n- Lunch: ${lCount} days\n- Dinner: ${dCount} days\n\nPlease repay the outstanding amount at your earliest convenience. Thank you!`;
    const url = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  // SMS Alert Link generator
  const sendSMS = (bill: any) => {
    const name = bill.members?.name ?? "Member";
    const mobile = bill.members?.mobile ?? "";
    const total = Number(bill.total_amount);
    const bCount = bill.breakfast_days;
    const lCount = bill.lunch_days;
    const dCount = bill.dinner_days;

    const msg = `Dear ${name}, your Mess Bill for ${monthLabel} is Rs. ${total}/- (B: ${bCount}, L: ${lCount}, D: ${dCount}). Please pay at the counter. Thank you!`;
    const url = `sms:${mobile}?body=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  const navMonth = (offset: number) => {
    const d = new Date(selectedMonth);
    d.setMonth(d.getMonth() + offset);
    setSelectedMonth(d);
  };

  const isBillsTableMissing = queryError?.message?.includes(
    'relation "public.bills" does not exist',
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Monthly Billing</h1>
          <p className="text-sm text-muted-foreground">
            Count present days, calculate charges, and send payment notifications.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => navMonth(-1)}>
            <Calendar className="h-4 w-4 mr-0.5" />-
          </Button>
          <span className="text-sm font-semibold px-2 min-w-[120px] text-center">{monthLabel}</span>
          <Button variant="outline" size="icon" onClick={() => navMonth(1)}>
            <Calendar className="h-4 w-4 ml-0.5" />+
          </Button>
        </div>
      </header>

      {/* Database Error Alert */}
      {isBillsTableMissing && (
        <div className="flex items-start gap-3 rounded-2xl border border-destructive/20 bg-destructive/5 p-4 text-destructive">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <div className="text-sm">
            <h3 className="font-bold">Supabase Database Setup Required</h3>
            <p className="mt-1 opacity-90">
              The <code>bills</code> table does not exist in your Supabase database yet. Please run
              the SQL migration script provided in the approved implementation plan within your
              Supabase SQL Editor.
            </p>
          </div>
        </div>
      )}

      {/* Grid: Rates Configuration & Aggregated Summary */}
      <div className="grid gap-6 md:grid-cols-[320px_1fr]">
        {/* Left: Rates Configuration */}
        <section className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
          <h2 className="text-base font-bold flex items-center gap-2">
            <CreditCard className="h-4.5 w-4.5 text-primary" /> Meal Rates (Rs.)
          </h2>
          <p className="text-xs text-muted-foreground">
            Adjust the daily charges per meal below. Click save to update rate definitions.
          </p>

          <div className="space-y-3 pt-2">
            <div className="grid grid-cols-[100px_1fr] items-center gap-3">
              <span className="text-xs font-semibold flex items-center gap-1.5 text-amber-600">
                <Coffee className="h-3.5 w-3.5" /> Breakfast
              </span>
              <Input
                type="number"
                value={breakfastRate}
                onChange={(e) => setBreakfastRate(Math.max(0, parseInt(e.target.value) || 0))}
                className="h-9 font-mono text-sm text-right"
              />
            </div>
            <div className="grid grid-cols-[100px_1fr] items-center gap-3">
              <span className="text-xs font-semibold flex items-center gap-1.5 text-orange-600">
                <Soup className="h-3.5 w-3.5" /> Lunch
              </span>
              <Input
                type="number"
                value={lunchRate}
                onChange={(e) => setLunchRate(Math.max(0, parseInt(e.target.value) || 0))}
                className="h-9 font-mono text-sm text-right"
              />
            </div>
            <div className="grid grid-cols-[100px_1fr] items-center gap-3">
              <span className="text-xs font-semibold flex items-center gap-1.5 text-blue-600">
                <Sandwich className="h-3.5 w-3.5" /> Dinner
              </span>
              <Input
                type="number"
                value={dinnerRate}
                onChange={(e) => setDinnerRate(Math.max(0, parseInt(e.target.value) || 0))}
                className="h-9 font-mono text-sm text-right"
              />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button size="sm" onClick={saveRates} className="flex-1">
              Save Rates
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => generateBills.mutate()}
              disabled={generateBills.isPending || isBillsTableMissing}
              className="flex-1 gap-1.5"
            >
              {generateBills.isPending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <FileText className="h-3.5 w-3.5" />
              )}
              Generate Bills
            </Button>
          </div>
        </section>

        {/* Right: Aggregated Summary */}
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-bold text-muted-foreground tracking-wide">
                Total Billed ({monthLabel})
              </span>
              <DollarSign className="h-5 w-5 text-primary opacity-60" />
            </div>
            <div className="mt-4">
              <div className="text-3xl font-extrabold font-mono">₹{stats.totalGenerated}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Generated invoices for {stats.count} members
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-bold text-success tracking-wide">
                Received Payments
              </span>
              <CheckCircle2 className="h-5 w-5 text-success opacity-60" />
            </div>
            <div className="mt-4">
              <div className="text-3xl font-extrabold font-mono text-success">
                ₹{stats.totalPaid}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.paidCount} of {stats.count} bills marked paid
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-bold text-destructive tracking-wide">
                Pending Collection
              </span>
              <TrendingUp className="h-5 w-5 text-destructive opacity-60" />
            </div>
            <div className="mt-4">
              <div className="text-3xl font-extrabold font-mono text-destructive">
                ₹{stats.totalUnpaid}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.unpaidCount} members pending payment
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Bills Ledger List */}
      <section className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden flex flex-col">
        {/* Table Search Header */}
        <div className="p-4 border-b border-border flex flex-wrap items-center gap-3 justify-between bg-muted/20">
          <div className="relative w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search member, room, or payment status..."
              className="h-9 pl-9"
            />
          </div>
          <div className="text-xs text-muted-foreground">
            Displaying <span className="font-semibold text-foreground">{filteredBills.length}</span>{" "}
            bills
          </div>
        </div>

        {/* Invoices Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase text-muted-foreground font-semibold border-b border-border">
              <tr>
                <th className="px-4 py-3 text-left">Member</th>
                <th className="px-4 py-3 text-left">Room</th>
                <th className="px-4 py-3 text-right">Breakfast</th>
                <th className="px-4 py-3 text-right">Lunch</th>
                <th className="px-4 py-3 text-right">Dinner</th>
                <th className="px-4 py-3 text-right">Total Amount</th>
                <th className="px-4 py-3 text-center">Payment Status</th>
                <th className="px-4 py-3 text-center">Alert Repayment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredBills.map((b: any) => {
                const totalAmount = Number(b.total_amount);
                const isPaid = b.status === "paid";
                return (
                  <tr key={b.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-semibold">{b.members?.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{b.members?.room_number}</td>
                    <td className="px-4 py-3 text-right font-mono text-xs">
                      {b.breakfast_days} days
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-xs">{b.lunch_days} days</td>
                    <td className="px-4 py-3 text-right font-mono text-xs">{b.dinner_days} days</td>
                    <td className="px-4 py-3 text-right font-bold font-mono">₹{totalAmount}</td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => toggleStatus.mutate({ id: b.id, currentStatus: b.status })}
                        disabled={toggleStatus.isPending}
                        className={cn(
                          "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer",
                          isPaid
                            ? "bg-success/10 text-success border-success/20 hover:bg-success/20"
                            : "bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20",
                        )}
                        title={`Click to mark as ${isPaid ? "Unpaid" : "Paid"}`}
                      >
                        {isPaid ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                        {isPaid ? "Paid" : "Unpaid"}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <Button
                          size="xs"
                          variant="ghost"
                          onClick={() => sendWhatsApp(b)}
                          className="text-success hover:bg-success/10 hover:text-success gap-1 text-[11px] h-7 px-2.5 rounded-lg border border-transparent hover:border-success/20"
                          title="Send reminder via WhatsApp"
                        >
                          <MessageSquare className="h-3 w-3" /> WhatsApp
                        </Button>
                        <Button
                          size="xs"
                          variant="ghost"
                          onClick={() => sendSMS(b)}
                          className="text-primary hover:bg-primary/10 hover:text-primary gap-1 text-[11px] h-7 px-2.5 rounded-lg border border-transparent hover:border-primary/20"
                          title="Send reminder via SMS"
                        >
                          <Send className="h-3 w-3" /> Text SMS
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredBills.length === 0 && !isLoading && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-sm text-muted-foreground">
                    {bills.length === 0
                      ? `No bills generated for ${monthLabel} yet. Click "Generate Bills" to calculate invoices.`
                      : "No matching records found."}
                  </td>
                </tr>
              )}
              {isLoading && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-sm text-muted-foreground">
                    <Loader2 className="h-5 w-5 animate-spin mx-auto text-primary" />
                    <span className="mt-2 block text-xs">Loading bills data...</span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
