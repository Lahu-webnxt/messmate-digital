import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { C as FileDown, D as Database } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-DfnFyk78.mjs";
import { n as downloadCSV } from "./format-DTeq1AeP.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/backup-DDhsCSS5.js
var import_jsx_runtime = require_jsx_runtime();
function BackupPage() {
  const exportMembers = async () => {
    const { data, error } = await supabase.from("members").select("*");
    if (error) return toast.error(error.message);
    const rows = [["Name", "Mobile", "Room", "Plan", "Join Date"]];
    (data ?? []).forEach((m) =>
      rows.push([m.name, m.mobile, m.room_number, m.meal_plan, m.join_date]),
    );
    downloadCSV(
      `messmate-members-${/* @__PURE__ */ new Date().toISOString().slice(0, 10)}.csv`,
      rows,
    );
  };
  const exportAttendance = async () => {
    const { data, error } = await supabase
      .from("attendance")
      .select(
        "date, breakfast_status, lunch_status, dinner_status, remarks, members(name, room_number)",
      );
    if (error) return toast.error(error.message);
    const rows = [["Date", "Member", "Room", "Breakfast", "Lunch", "Dinner", "Remarks"]];
    (data ?? []).forEach((r) =>
      rows.push([
        r.date,
        r.members?.name,
        r.members?.room_number,
        r.breakfast_status,
        r.lunch_status,
        r.dinner_status,
        r.remarks ?? "",
      ]),
    );
    downloadCSV(
      `messmate-attendance-${/* @__PURE__ */ new Date().toISOString().slice(0, 10)}.csv`,
      rows,
    );
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "p-6",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
        className: "mb-6",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
            className: "text-2xl font-bold",
            children: "Backup & Export",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "text-sm text-muted-foreground",
            children: "Download a copy of your data anytime.",
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "grid gap-4 sm:grid-cols-2",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "rounded-2xl border border-border bg-card p-6 shadow-sm",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {
                className: "h-6 w-6 text-primary",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                className: "mt-3 font-semibold",
                children: "Members CSV",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "text-sm text-muted-foreground",
                children: "Export the full members list.",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                className: "mt-4 gap-2",
                onClick: exportMembers,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4" }),
                  " Download",
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "rounded-2xl border border-border bg-card p-6 shadow-sm",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {
                className: "h-6 w-6 text-primary",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                className: "mt-3 font-semibold",
                children: "Attendance CSV",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "text-sm text-muted-foreground",
                children: "Export all attendance records.",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                className: "mt-4 gap-2",
                onClick: exportAttendance,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4" }),
                  " Download",
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
//#endregion
export { BackupPage as component };
