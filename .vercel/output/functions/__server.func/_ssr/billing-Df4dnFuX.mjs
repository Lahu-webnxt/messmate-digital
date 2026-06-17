import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import {
  A as Coffee,
  E as DollarSign,
  M as CircleCheck,
  N as CircleAlert,
  O as CreditCard,
  S as FileText,
  V as Calendar,
  _ as MessageSquare,
  d as Sandwich,
  i as TrendingUp,
  l as Send,
  s as Soup,
  t as X,
  u as Search,
  v as LoaderCircle,
  z as Check,
} from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-DfnFyk78.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import {
  i as useQueryClient,
  n as useQuery,
  t as useMutation,
} from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/billing-Df4dnFuX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function BillingPage() {
  const qc = useQueryClient();
  const [selectedMonth, setSelectedMonth] = (0, import_react.useState)(() => {
    return /* @__PURE__ */ new Date();
  });
  const [search, setSearch] = (0, import_react.useState)("");
  const [breakfastRate, setBreakfastRate] = (0, import_react.useState)(() => {
    return Number(localStorage.getItem("rate_breakfast") ?? "50");
  });
  const [lunchRate, setLunchRate] = (0, import_react.useState)(() => {
    return Number(localStorage.getItem("rate_lunch") ?? "80");
  });
  const [dinnerRate, setDinnerRate] = (0, import_react.useState)(() => {
    return Number(localStorage.getItem("rate_dinner") ?? "80");
  });
  const saveRates = () => {
    localStorage.setItem("rate_breakfast", String(breakfastRate));
    localStorage.setItem("rate_lunch", String(lunchRate));
    localStorage.setItem("rate_dinner", String(dinnerRate));
    toast.success("Rates saved successfully!");
  };
  const selectedMonthStr = (0, import_react.useMemo)(() => {
    return `${selectedMonth.getFullYear()}-${String(selectedMonth.getMonth() + 1).padStart(2, "0")}`;
  }, [selectedMonth]);
  const monthLabel = (0, import_react.useMemo)(() => {
    return selectedMonth.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  }, [selectedMonth]);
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
  const filteredBills = (0, import_react.useMemo)(() => {
    const q = search.trim().toLowerCase();
    if (!q) return bills;
    return bills.filter(
      (b) =>
        (b.members?.name ?? "").toLowerCase().includes(q) ||
        (b.members?.room_number ?? "").toLowerCase().includes(q) ||
        b.status.toLowerCase().includes(q),
    );
  }, [bills, search]);
  const stats = (0, import_react.useMemo)(() => {
    let totalGenerated = 0;
    let totalPaid = 0;
    let paidCount = 0;
    let unpaidCount = 0;
    bills.forEach((b) => {
      const amt = Number(b.total_amount);
      totalGenerated += amt;
      if (b.status === "paid") {
        totalPaid += amt;
        paidCount++;
      } else unpaidCount++;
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
  const generateBills = useMutation({
    mutationFn: async () => {
      const { data: members, error: mError } = await supabase.from("members").select("*");
      if (mError) throw mError;
      if (!members || members.length === 0) throw new Error("No members found. Add members first.");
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
      const billsPayload = members.map((m) => {
        const mAttendance = (attendance ?? []).filter((a) => a.member_id === m.id);
        const breakfast_days = mAttendance.filter((a) => a.breakfast_status === "present").length;
        const lunch_days = mAttendance.filter((a) => a.lunch_status === "present").length;
        const dinner_days = mAttendance.filter((a) => a.dinner_status === "present").length;
        const total_amount =
          breakfast_days * breakfastRate + lunch_days * lunchRate + dinner_days * dinnerRate;
        const existingBill = bills.find((b) => b.member_id === m.id);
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
          updated_at: /* @__PURE__ */ new Date().toISOString(),
        };
      });
      const { error: bError } = await supabase
        .from("bills")
        .upsert(billsPayload, { onConflict: "member_id,month" });
      if (bError) throw bError;
    },
    onSuccess: () => {
      toast.success(`Bills generated successfully for ${monthLabel}!`);
      qc.invalidateQueries({ queryKey: ["bills"] });
    },
    onError: (err) => {
      if (err.message?.includes('relation "public.bills" does not exist'))
        toast.error(
          "Database table 'bills' not found. Please verify you ran the Supabase SQL migration.",
        );
      else toast.error("Error generating bills: " + err.message);
    },
  });
  const toggleStatus = useMutation({
    mutationFn: async (vars) => {
      const nextStatus = vars.currentStatus === "paid" ? "unpaid" : "paid";
      const { error } = await supabase
        .from("bills")
        .update({
          status: nextStatus,
          updated_at: /* @__PURE__ */ new Date().toISOString(),
        })
        .eq("id", vars.id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Payment status updated!");
      qc.invalidateQueries({ queryKey: ["bills"] });
    },
    onError: (err) => toast.error(err.message),
  });
  const sendWhatsApp = (bill) => {
    const name = bill.members?.name ?? "Member";
    const mobile = bill.members?.mobile ?? "";
    const total = Number(bill.total_amount);
    const bCount = bill.breakfast_days;
    const lCount = bill.lunch_days;
    const dCount = bill.dinner_days;
    let phone = mobile.replace(/\D/g, "");
    if (phone.length === 10) phone = "91" + phone;
    if (!phone) {
      toast.error("Invalid mobile number.");
      return;
    }
    const msg = `Dear ${name}, your Mess Bill for ${monthLabel} is Rs. ${total}/-.\n\nSummary of days present:\n- Breakfast: ${bCount} days\n- Lunch: ${lCount} days\n- Dinner: ${dCount} days\n\nPlease repay the outstanding amount at your earliest convenience. Thank you!`;
    const url = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };
  const sendSMS = (bill) => {
    const name = bill.members?.name ?? "Member";
    const mobile = bill.members?.mobile ?? "";
    const msg = `Dear ${name}, your Mess Bill for ${monthLabel} is Rs. ${Number(bill.total_amount)}/- (B: ${bill.breakfast_days}, L: ${bill.lunch_days}, D: ${bill.dinner_days}). Please pay at the counter. Thank you!`;
    const url = `sms:${mobile}?body=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };
  const navMonth = (offset) => {
    const d = new Date(selectedMonth);
    d.setMonth(d.getMonth() + offset);
    setSelectedMonth(d);
  };
  const isBillsTableMissing = queryError?.message?.includes(
    'relation "public.bills" does not exist',
  );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "p-6 space-y-6",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
        className: "flex flex-wrap items-center justify-between gap-4",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                className: "text-2xl font-bold tracking-tight",
                children: "Monthly Billing",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "text-sm text-muted-foreground",
                children: "Count present days, calculate charges, and send payment notifications.",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                variant: "outline",
                size: "icon",
                onClick: () => navMonth(-1),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
                    className: "h-4 w-4 mr-0.5",
                  }),
                  "-",
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className: "text-sm font-semibold px-2 min-w-[120px] text-center",
                children: monthLabel,
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                variant: "outline",
                size: "icon",
                onClick: () => navMonth(1),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
                    className: "h-4 w-4 ml-0.5",
                  }),
                  "+",
                ],
              }),
            ],
          }),
        ],
      }),
      isBillsTableMissing &&
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className:
            "flex items-start gap-3 rounded-2xl border border-destructive/20 bg-destructive/5 p-4 text-destructive",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
              className: "h-5 w-5 shrink-0 mt-0.5",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "text-sm",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                  className: "font-bold",
                  children: "Supabase Database Setup Required",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                  className: "mt-1 opacity-90",
                  children: [
                    "The ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "bills" }),
                    " table does not exist in your Supabase database yet. Please run the SQL migration script provided in the approved implementation plan within your Supabase SQL Editor.",
                  ],
                }),
              ],
            }),
          ],
        }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "grid gap-6 md:grid-cols-[320px_1fr]",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
            className: "rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
                className: "text-base font-bold flex items-center gap-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {
                    className: "h-4.5 w-4.5 text-primary",
                  }),
                  " Meal Rates (Rs.)",
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "text-xs text-muted-foreground",
                children:
                  "Adjust the daily charges per meal below. Click save to update rate definitions.",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "space-y-3 pt-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "grid grid-cols-[100px_1fr] items-center gap-3",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                        className: "text-xs font-semibold flex items-center gap-1.5 text-amber-600",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, {
                            className: "h-3.5 w-3.5",
                          }),
                          " Breakfast",
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                        type: "number",
                        value: breakfastRate,
                        onChange: (e) =>
                          setBreakfastRate(Math.max(0, parseInt(e.target.value) || 0)),
                        className: "h-9 font-mono text-sm text-right",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "grid grid-cols-[100px_1fr] items-center gap-3",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                        className:
                          "text-xs font-semibold flex items-center gap-1.5 text-orange-600",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Soup, {
                            className: "h-3.5 w-3.5",
                          }),
                          " Lunch",
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                        type: "number",
                        value: lunchRate,
                        onChange: (e) => setLunchRate(Math.max(0, parseInt(e.target.value) || 0)),
                        className: "h-9 font-mono text-sm text-right",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "grid grid-cols-[100px_1fr] items-center gap-3",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                        className: "text-xs font-semibold flex items-center gap-1.5 text-blue-600",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sandwich, {
                            className: "h-3.5 w-3.5",
                          }),
                          " Dinner",
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                        type: "number",
                        value: dinnerRate,
                        onChange: (e) => setDinnerRate(Math.max(0, parseInt(e.target.value) || 0)),
                        className: "h-9 font-mono text-sm text-right",
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex gap-2 pt-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                    size: "sm",
                    onClick: saveRates,
                    className: "flex-1",
                    children: "Save Rates",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                    size: "sm",
                    variant: "outline",
                    onClick: () => generateBills.mutate(),
                    disabled: generateBills.isPending || isBillsTableMissing,
                    className: "flex-1 gap-1.5",
                    children: [
                      generateBills.isPending
                        ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                            className: "h-3.5 w-3.5 animate-spin",
                          })
                        : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
                            className: "h-3.5 w-3.5",
                          }),
                      "Generate Bills",
                    ],
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
            className: "grid gap-4 sm:grid-cols-3",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className:
                  "rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center justify-between",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                        className:
                          "text-xs uppercase font-bold text-muted-foreground tracking-wide",
                        children: ["Total Billed (", monthLabel, ")"],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, {
                        className: "h-5 w-5 text-primary opacity-60",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "mt-4",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "text-3xl font-extrabold font-mono",
                        children: ["₹", stats.totalGenerated],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                        className: "text-xs text-muted-foreground mt-1",
                        children: ["Generated invoices for ", stats.count, " members"],
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className:
                  "rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center justify-between",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className: "text-xs uppercase font-bold text-success tracking-wide",
                        children: "Received Payments",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
                        className: "h-5 w-5 text-success opacity-60",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "mt-4",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "text-3xl font-extrabold font-mono text-success",
                        children: ["₹", stats.totalPaid],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                        className: "text-xs text-muted-foreground mt-1",
                        children: [stats.paidCount, " of ", stats.count, " bills marked paid"],
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className:
                  "rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center justify-between",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className: "text-xs uppercase font-bold text-destructive tracking-wide",
                        children: "Pending Collection",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
                        className: "h-5 w-5 text-destructive opacity-60",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "mt-4",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "text-3xl font-extrabold font-mono text-destructive",
                        children: ["₹", stats.totalUnpaid],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                        className: "text-xs text-muted-foreground mt-1",
                        children: [stats.unpaidCount, " members pending payment"],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
        className:
          "rounded-2xl border border-border bg-card shadow-sm overflow-hidden flex flex-col",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className:
              "p-4 border-b border-border flex flex-wrap items-center gap-3 justify-between bg-muted/20",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "relative w-80",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
                    className:
                      "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                    value: search,
                    onChange: (e) => setSearch(e.target.value),
                    placeholder: "Search member, room, or payment status...",
                    className: "h-9 pl-9",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "text-xs text-muted-foreground",
                children: [
                  "Displaying ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className: "font-semibold text-foreground",
                    children: filteredBills.length,
                  }),
                  " bills",
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "overflow-x-auto",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
              className: "w-full text-sm",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
                  className:
                    "bg-muted/40 text-xs uppercase text-muted-foreground font-semibold border-b border-border",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                        className: "px-4 py-3 text-left",
                        children: "Member",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                        className: "px-4 py-3 text-left",
                        children: "Room",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                        className: "px-4 py-3 text-right",
                        children: "Breakfast",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                        className: "px-4 py-3 text-right",
                        children: "Lunch",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                        className: "px-4 py-3 text-right",
                        children: "Dinner",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                        className: "px-4 py-3 text-right",
                        children: "Total Amount",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                        className: "px-4 py-3 text-center",
                        children: "Payment Status",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                        className: "px-4 py-3 text-center",
                        children: "Alert Repayment",
                      }),
                    ],
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
                  className: "divide-y divide-border",
                  children: [
                    filteredBills.map((b) => {
                      const totalAmount = Number(b.total_amount);
                      const isPaid = b.status === "paid";
                      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                        "tr",
                        {
                          className: "hover:bg-muted/30 transition-colors",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                              className: "px-4 py-3 font-semibold",
                              children: b.members?.name,
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                              className: "px-4 py-3 text-muted-foreground",
                              children: b.members?.room_number,
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
                              className: "px-4 py-3 text-right font-mono text-xs",
                              children: [b.breakfast_days, " days"],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
                              className: "px-4 py-3 text-right font-mono text-xs",
                              children: [b.lunch_days, " days"],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
                              className: "px-4 py-3 text-right font-mono text-xs",
                              children: [b.dinner_days, " days"],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
                              className: "px-4 py-3 text-right font-bold font-mono",
                              children: ["₹", totalAmount],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                              className: "px-4 py-3 text-center",
                              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                                onClick: () =>
                                  toggleStatus.mutate({
                                    id: b.id,
                                    currentStatus: b.status,
                                  }),
                                disabled: toggleStatus.isPending,
                                className: cn(
                                  "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer",
                                  isPaid
                                    ? "bg-success/10 text-success border-success/20 hover:bg-success/20"
                                    : "bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20",
                                ),
                                title: `Click to mark as ${isPaid ? "Unpaid" : "Paid"}`,
                                children: [
                                  isPaid
                                    ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
                                        className: "h-3 w-3",
                                      })
                                    : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
                                        className: "h-3 w-3",
                                      }),
                                  isPaid ? "Paid" : "Unpaid",
                                ],
                              }),
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                              className: "px-4 py-3 text-center",
                              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                className: "flex items-center justify-center gap-1.5",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                                    size: "xs",
                                    variant: "ghost",
                                    onClick: () => sendWhatsApp(b),
                                    className:
                                      "text-success hover:bg-success/10 hover:text-success gap-1 text-[11px] h-7 px-2.5 rounded-lg border border-transparent hover:border-success/20",
                                    title: "Send reminder via WhatsApp",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
                                        className: "h-3 w-3",
                                      }),
                                      " WhatsApp",
                                    ],
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                                    size: "xs",
                                    variant: "ghost",
                                    onClick: () => sendSMS(b),
                                    className:
                                      "text-primary hover:bg-primary/10 hover:text-primary gap-1 text-[11px] h-7 px-2.5 rounded-lg border border-transparent hover:border-primary/20",
                                    title: "Send reminder via SMS",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
                                        className: "h-3 w-3",
                                      }),
                                      " Text SMS",
                                    ],
                                  }),
                                ],
                              }),
                            }),
                          ],
                        },
                        b.id,
                      );
                    }),
                    filteredBills.length === 0 &&
                      !isLoading &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          colSpan: 8,
                          className: "px-4 py-12 text-center text-sm text-muted-foreground",
                          children:
                            bills.length === 0
                              ? `No bills generated for ${monthLabel} yet. Click "Generate Bills" to calculate invoices.`
                              : "No matching records found.",
                        }),
                      }),
                    isLoading &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
                          colSpan: 8,
                          className: "px-4 py-12 text-center text-sm text-muted-foreground",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                              className: "h-5 w-5 animate-spin mx-auto text-primary",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                              className: "mt-2 block text-xs",
                              children: "Loading bills data...",
                            }),
                          ],
                        }),
                      }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
//#endregion
export { BillingPage as component };
