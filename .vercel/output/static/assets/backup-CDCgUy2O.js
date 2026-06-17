import { t as e } from "./jsx-runtime-n5LQ9ujS.js";
import { t } from "./file-down-_eusmPVk.js";
import { H as n, P as r, X as i, t as a } from "./index-DBPa61gr.js";
import { n as o } from "./format-DcNJE1Dw.js";
var s = e();
function c() {
  return (0, s.jsxs)(`div`, {
    className: `p-6`,
    children: [
      (0, s.jsxs)(`header`, {
        className: `mb-6`,
        children: [
          (0, s.jsx)(`h1`, { className: `text-2xl font-bold`, children: `Backup & Export` }),
          (0, s.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: `Download a copy of your data anytime.`,
          }),
        ],
      }),
      (0, s.jsxs)(`div`, {
        className: `grid gap-4 sm:grid-cols-2`,
        children: [
          (0, s.jsxs)(`div`, {
            className: `rounded-2xl border border-border bg-card p-6 shadow-sm`,
            children: [
              (0, s.jsx)(n, { className: `h-6 w-6 text-primary` }),
              (0, s.jsx)(`h2`, { className: `mt-3 font-semibold`, children: `Members CSV` }),
              (0, s.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: `Export the full members list.`,
              }),
              (0, s.jsxs)(r, {
                className: `mt-4 gap-2`,
                onClick: async () => {
                  let { data: e, error: t } = await i.from(`members`).select(`*`);
                  if (t) return a.error(t.message);
                  let n = [[`Name`, `Mobile`, `Room`, `Plan`, `Join Date`]];
                  ((e ?? []).forEach((e) =>
                    n.push([e.name, e.mobile, e.room_number, e.meal_plan, e.join_date]),
                  ),
                    o(`messmate-members-${new Date().toISOString().slice(0, 10)}.csv`, n));
                },
                children: [(0, s.jsx)(t, { className: `h-4 w-4` }), ` Download`],
              }),
            ],
          }),
          (0, s.jsxs)(`div`, {
            className: `rounded-2xl border border-border bg-card p-6 shadow-sm`,
            children: [
              (0, s.jsx)(n, { className: `h-6 w-6 text-primary` }),
              (0, s.jsx)(`h2`, { className: `mt-3 font-semibold`, children: `Attendance CSV` }),
              (0, s.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: `Export all attendance records.`,
              }),
              (0, s.jsxs)(r, {
                className: `mt-4 gap-2`,
                onClick: async () => {
                  let { data: e, error: t } = await i
                    .from(`attendance`)
                    .select(
                      `date, breakfast_status, lunch_status, dinner_status, remarks, members(name, room_number)`,
                    );
                  if (t) return a.error(t.message);
                  let n = [[`Date`, `Member`, `Room`, `Breakfast`, `Lunch`, `Dinner`, `Remarks`]];
                  ((e ?? []).forEach((e) =>
                    n.push([
                      e.date,
                      e.members?.name,
                      e.members?.room_number,
                      e.breakfast_status,
                      e.lunch_status,
                      e.dinner_status,
                      e.remarks ?? ``,
                    ]),
                  ),
                    o(`messmate-attendance-${new Date().toISOString().slice(0, 10)}.csv`, n));
                },
                children: [(0, s.jsx)(t, { className: `h-4 w-4` }), ` Download`],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { c as component };
