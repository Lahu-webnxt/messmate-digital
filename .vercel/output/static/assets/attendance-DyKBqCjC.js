import { t as e } from "./jsx-runtime-n5LQ9ujS.js";
import { G as t, P as n, U as r, Z as i } from "./index-DBPa61gr.js";
var a = t(`arrow-right`, [
    [`path`, { d: `M5 12h14`, key: `1ays0h` }],
    [`path`, { d: `m12 5 7 7-7 7`, key: `xquz4c` }],
  ]),
  o = e();
function s() {
  return (0, o.jsxs)(`div`, {
    className: `p-6`,
    children: [
      (0, o.jsxs)(`header`, {
        className: `mb-6`,
        children: [
          (0, o.jsx)(`h1`, { className: `text-2xl font-bold`, children: `Attendance` }),
          (0, o.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: `Daily attendance is marked directly from each member's notebook.`,
          }),
        ],
      }),
      (0, o.jsxs)(`div`, {
        className: `grid place-items-center rounded-2xl border border-dashed border-border bg-card p-12 text-center shadow-sm`,
        children: [
          (0, o.jsx)(`div`, {
            className: `grid h-14 w-14 place-items-center rounded-2xl bg-accent text-accent-foreground`,
            children: (0, o.jsx)(r, { className: `h-6 w-6` }),
          }),
          (0, o.jsx)(`p`, {
            className: `mt-4 max-w-md text-sm text-muted-foreground`,
            children: `Open Members to search a member and tap the Lunch / Dinner cell to mark Present, Absent or leave unmarked. Use "Mark All Present" for bulk action.`,
          }),
          (0, o.jsx)(n, {
            asChild: !0,
            className: `mt-5 gap-2`,
            children: (0, o.jsxs)(i, {
              to: `/members`,
              children: [`Open Members `, (0, o.jsx)(a, { className: `h-4 w-4` })],
            }),
          }),
        ],
      }),
    ],
  });
}
export { s as component };
