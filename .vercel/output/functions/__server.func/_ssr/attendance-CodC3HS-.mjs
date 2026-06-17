import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { W as ArrowRight, j as ClipboardCheck } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/attendance-CodC3HS-.js
var import_jsx_runtime = require_jsx_runtime();
function AttendancePage() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "p-6",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
        className: "mb-6",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
            className: "text-2xl font-bold",
            children: "Attendance",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "text-sm text-muted-foreground",
            children: "Daily attendance is marked directly from each member's notebook.",
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className:
          "grid place-items-center rounded-2xl border border-dashed border-border bg-card p-12 text-center shadow-sm",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className:
              "grid h-14 w-14 place-items-center rounded-2xl bg-accent text-accent-foreground",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, {
              className: "h-6 w-6",
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "mt-4 max-w-md text-sm text-muted-foreground",
            children:
              'Open Members to search a member and tap the Lunch / Dinner cell to mark Present, Absent or leave unmarked. Use "Mark All Present" for bulk action.',
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
            asChild: true,
            className: "mt-5 gap-2",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
              to: "/members",
              children: [
                "Open Members ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
//#endregion
export { AttendancePage as component };
