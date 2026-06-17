import { t as e } from "./jsx-runtime-n5LQ9ujS.js";
import { t } from "./useQuery-E-WGZ5Zp.js";
import { t as n } from "./file-down-_eusmPVk.js";
import { P as r, X as i } from "./index-DBPa61gr.js";
import { n as a } from "./format-DcNJE1Dw.js";
var o = e();
function s() {
  let { data: e = [] } = t({
    queryKey: [`report`, `all`],
    queryFn: async () => {
      let { data: e } = await i
        .from(`attendance`)
        .select(
          `date, breakfast_status, lunch_status, dinner_status, remarks, members(name, room_number, meal_plan)`,
        )
        .order(`date`, { ascending: !1 })
        .limit(200);
      return e ?? [];
    },
  });
  return (0, o.jsxs)(`div`, {
    className: `p-6`,
    children: [
      (0, o.jsxs)(`header`, {
        className: `mb-6 flex flex-wrap items-center justify-between gap-3`,
        children: [
          (0, o.jsxs)(`div`, {
            children: [
              (0, o.jsx)(`h1`, { className: `text-2xl font-bold`, children: `Reports` }),
              (0, o.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: `Recent attendance entries across all members`,
              }),
            ],
          }),
          (0, o.jsxs)(r, {
            onClick: () => {
              let t = [
                [`Date`, `Member`, `Room`, `Plan`, `Breakfast`, `Lunch`, `Dinner`, `Remarks`],
              ];
              (e.forEach((e) => {
                t.push([
                  e.date,
                  e.members?.name ?? ``,
                  e.members?.room_number ?? ``,
                  e.members?.meal_plan ?? ``,
                  e.breakfast_status,
                  e.lunch_status,
                  e.dinner_status,
                  e.remarks ?? ``,
                ]);
              }),
                a(`messmate-report-${new Date().toISOString().slice(0, 10)}.csv`, t));
            },
            className: `gap-2`,
            children: [(0, o.jsx)(n, { className: `h-4 w-4` }), ` Export CSV`],
          }),
        ],
      }),
      (0, o.jsx)(`div`, {
        className: `overflow-hidden rounded-2xl border border-border bg-card shadow-sm`,
        children: (0, o.jsxs)(`table`, {
          className: `w-full text-sm`,
          children: [
            (0, o.jsx)(`thead`, {
              className: `bg-muted/60 text-xs uppercase text-muted-foreground`,
              children: (0, o.jsxs)(`tr`, {
                children: [
                  (0, o.jsx)(`th`, { className: `px-4 py-3 text-left`, children: `Date` }),
                  (0, o.jsx)(`th`, { className: `px-4 py-3 text-left`, children: `Member` }),
                  (0, o.jsx)(`th`, { className: `px-4 py-3 text-left`, children: `Room` }),
                  (0, o.jsx)(`th`, { className: `px-4 py-3 text-left`, children: `Breakfast` }),
                  (0, o.jsx)(`th`, { className: `px-4 py-3 text-left`, children: `Lunch` }),
                  (0, o.jsx)(`th`, { className: `px-4 py-3 text-left`, children: `Dinner` }),
                  (0, o.jsx)(`th`, { className: `px-4 py-3 text-left`, children: `Remarks` }),
                ],
              }),
            }),
            (0, o.jsxs)(`tbody`, {
              children: [
                e.map((e, t) =>
                  (0, o.jsxs)(
                    `tr`,
                    {
                      className: `border-t border-border`,
                      children: [
                        (0, o.jsx)(`td`, {
                          className: `px-4 py-2.5 font-medium`,
                          children: new Date(e.date).toLocaleDateString(`en-GB`),
                        }),
                        (0, o.jsx)(`td`, { className: `px-4 py-2.5`, children: e.members?.name }),
                        (0, o.jsx)(`td`, {
                          className: `px-4 py-2.5 text-muted-foreground`,
                          children: e.members?.room_number,
                        }),
                        (0, o.jsx)(`td`, {
                          className: `px-4 py-2.5 capitalize`,
                          children: e.breakfast_status.replace(`_`, ` `),
                        }),
                        (0, o.jsx)(`td`, {
                          className: `px-4 py-2.5 capitalize`,
                          children: e.lunch_status.replace(`_`, ` `),
                        }),
                        (0, o.jsx)(`td`, {
                          className: `px-4 py-2.5 capitalize`,
                          children: e.dinner_status.replace(`_`, ` `),
                        }),
                        (0, o.jsx)(`td`, {
                          className: `px-4 py-2.5 text-muted-foreground`,
                          children: e.remarks ?? `—`,
                        }),
                      ],
                    },
                    t,
                  ),
                ),
                e.length === 0 &&
                  (0, o.jsx)(`tr`, {
                    children: (0, o.jsx)(`td`, {
                      colSpan: 7,
                      className: `px-4 py-10 text-center text-sm text-muted-foreground`,
                      children: `No attendance records yet.`,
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
export { s as component };
