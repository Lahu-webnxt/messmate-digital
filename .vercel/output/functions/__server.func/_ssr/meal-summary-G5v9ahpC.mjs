import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as supabase } from "./client-DfnFyk78.mjs";
import { r as formatDateISO } from "./format-DTeq1AeP.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/meal-summary-G5v9ahpC.js
var import_jsx_runtime = require_jsx_runtime();
function MealSummary() {
  const monthStart = (() => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(1);
    return formatDateISO(d);
  })();
  const monthEnd = (() => {
    const d = /* @__PURE__ */ new Date();
    d.setMonth(d.getMonth() + 1);
    d.setDate(0);
    return formatDateISO(d);
  })();
  const { data: rows = [] } = useQuery({
    queryKey: ["meal-summary", monthStart],
    queryFn: async () => {
      const { data } = await supabase
        .from("attendance")
        .select(
          "breakfast_status, lunch_status, dinner_status, member_id, members(name, room_number, meal_plan)",
        )
        .gte("date", monthStart)
        .lte("date", monthEnd);
      return data ?? [];
    },
  });
  const map = /* @__PURE__ */ new Map();
  rows.forEach((r) => {
    const k = r.member_id;
    const cur = map.get(k) ?? {
      name: r.members?.name ?? "",
      room: r.members?.room_number ?? "",
      plan: r.members?.meal_plan ?? "",
      breakfast: 0,
      lunch: 0,
      dinner: 0,
    };
    if (r.breakfast_status === "present") cur.breakfast++;
    if (r.lunch_status === "present") cur.lunch++;
    if (r.dinner_status === "present") cur.dinner++;
    map.set(k, cur);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "p-6",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
        className: "mb-6",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
            className: "text-2xl font-bold",
            children: "Meal Summary",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "text-sm text-muted-foreground",
            children: "Member-wise meal count for this month",
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "overflow-hidden rounded-2xl border border-border bg-card shadow-sm",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
          className: "w-full text-sm",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
              className: "bg-muted/60 text-xs uppercase text-muted-foreground",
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
                    className: "px-4 py-3 text-left",
                    children: "Plan",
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
                    children: "Total",
                  }),
                ],
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
              children: [
                Array.from(map.values()).map((m, i) =>
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                    "tr",
                    {
                      className: "border-t border-border",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-2.5 font-medium",
                          children: m.name,
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-2.5 text-muted-foreground",
                          children: m.room,
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-2.5 capitalize",
                          children: m.plan.replace("_", " "),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className:
                            "px-4 py-2.5 text-right text-[oklch(var(--breakfast))] font-semibold",
                          children: m.breakfast,
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className:
                            "px-4 py-2.5 text-right text-[oklch(var(--lunch))] font-semibold",
                          children: m.lunch,
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className:
                            "px-4 py-2.5 text-right text-[oklch(var(--dinner))] font-semibold",
                          children: m.dinner,
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-2.5 text-right font-bold",
                          children: m.breakfast + m.lunch + m.dinner,
                        }),
                      ],
                    },
                    i,
                  ),
                ),
                map.size === 0 &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                      colSpan: 7,
                      className: "px-4 py-10 text-center text-sm text-muted-foreground",
                      children: "No data this month yet.",
                    }),
                  }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
//#endregion
export { MealSummary as component };
