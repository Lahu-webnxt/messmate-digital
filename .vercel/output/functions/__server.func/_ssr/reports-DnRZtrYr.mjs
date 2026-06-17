import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { C as FileDown } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-DfnFyk78.mjs";
import { n as downloadCSV } from "./format-DTeq1AeP.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reports-DnRZtrYr.js
var import_jsx_runtime = require_jsx_runtime();
function ReportsPage() {
  const { data: rows = [] } = useQuery({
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
    const csv = [["Date", "Member", "Room", "Plan", "Breakfast", "Lunch", "Dinner", "Remarks"]];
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
    downloadCSV(
      `messmate-report-${/* @__PURE__ */ new Date().toISOString().slice(0, 10)}.csv`,
      csv,
    );
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "p-6",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
        className: "mb-6 flex flex-wrap items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                className: "text-2xl font-bold",
                children: "Reports",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "text-sm text-muted-foreground",
                children: "Recent attendance entries across all members",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
            onClick: exportAll,
            className: "gap-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4" }),
              " Export CSV",
            ],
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
                    children: "Date",
                  }),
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
                    children: "Breakfast",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                    className: "px-4 py-3 text-left",
                    children: "Lunch",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                    className: "px-4 py-3 text-left",
                    children: "Dinner",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                    className: "px-4 py-3 text-left",
                    children: "Remarks",
                  }),
                ],
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
              children: [
                rows.map((r, i) =>
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                    "tr",
                    {
                      className: "border-t border-border",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-2.5 font-medium",
                          children: new Date(r.date).toLocaleDateString("en-GB"),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-2.5",
                          children: r.members?.name,
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-2.5 text-muted-foreground",
                          children: r.members?.room_number,
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-2.5 capitalize",
                          children: r.breakfast_status.replace("_", " "),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-2.5 capitalize",
                          children: r.lunch_status.replace("_", " "),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-2.5 capitalize",
                          children: r.dinner_status.replace("_", " "),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-2.5 text-muted-foreground",
                          children: r.remarks ?? "—",
                        }),
                      ],
                    },
                    i,
                  ),
                ),
                rows.length === 0 &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                      colSpan: 7,
                      className: "px-4 py-10 text-center text-sm text-muted-foreground",
                      children: "No attendance records yet.",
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
export { ReportsPage as component };
