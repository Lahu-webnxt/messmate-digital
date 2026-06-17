import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import {
  A as Coffee,
  d as Sandwich,
  i as TrendingUp,
  n as Utensils,
  r as Users,
  s as Soup,
} from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-DfnFyk78.mjs";
import { r as formatDateISO } from "./format-DTeq1AeP.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-CEseAKSi.js
var import_jsx_runtime = require_jsx_runtime();
function Dashboard() {
  const today = formatDateISO(/* @__PURE__ */ new Date());
  const { data: members = [] } = useQuery({
    queryKey: ["members"],
    queryFn: async () => (await supabase.from("members").select("*")).data ?? [],
  });
  const { data: todayAttendance = [] } = useQuery({
    queryKey: ["attendance", "today", today],
    queryFn: async () =>
      (await supabase.from("attendance").select("*").eq("date", today)).data ?? [],
  });
  const breakfastToday = todayAttendance.filter((a) => a.breakfast_status === "present").length;
  const lunchToday = todayAttendance.filter((a) => a.lunch_status === "present").length;
  const dinnerToday = todayAttendance.filter((a) => a.dinner_status === "present").length;
  const absentToday = todayAttendance.filter(
    (a) =>
      a.breakfast_status === "absent" ||
      a.lunch_status === "absent" ||
      a.dinner_status === "absent",
  ).length;
  const tiles = [
    {
      label: "Total Members",
      value: members.length,
      icon: Users,
      color: "from-violet-500 to-fuchsia-500",
    },
    {
      label: "Breakfast Today",
      value: breakfastToday,
      icon: Coffee,
      color: "from-yellow-400 to-amber-500",
    },
    {
      label: "Lunch Today",
      value: lunchToday,
      icon: Soup,
      color: "from-orange-400 to-amber-500",
    },
    {
      label: "Dinner Today",
      value: dinnerToday,
      icon: Sandwich,
      color: "from-blue-500 to-sky-500",
    },
    {
      label: "Absent Today",
      value: absentToday,
      icon: TrendingUp,
      color: "from-rose-500 to-red-500",
    },
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "p-6",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
        className: "mb-6",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
            className: "text-2xl font-bold",
            children: "Dashboard",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "text-sm text-muted-foreground",
            children: "Today's mess overview",
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-5",
        children: tiles.map((t) =>
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "div",
            {
              className:
                "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: `grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${t.color} text-white shadow`,
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(t.icon, {
                    className: "h-5 w-5",
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "min-w-0",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "truncate text-3xl font-bold",
                      children: t.value,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "truncate text-xs uppercase tracking-wide text-muted-foreground",
                      children: t.label,
                    }),
                  ],
                }),
              ],
            },
            t.label,
          ),
        ),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex items-center gap-2 text-sm font-semibold",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Utensils, {
                className: "h-4 w-4 text-primary",
              }),
              " Welcome back, Mess Manager",
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "mt-2 text-sm text-muted-foreground",
            children:
              "Open the Members page to mark today's attendance, search members, or review the notebook for any member.",
          }),
        ],
      }),
    ],
  });
}
//#endregion
export { Dashboard as component };
