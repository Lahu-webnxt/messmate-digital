import { t as e } from "./jsx-runtime-n5LQ9ujS.js";
import { t } from "./useQuery-E-WGZ5Zp.js";
import { X as n } from "./index-DBPa61gr.js";
import { r } from "./format-DcNJE1Dw.js";
var i = e();
function a() {
  let e = (() => {
      let e = new Date();
      return (e.setDate(1), r(e));
    })(),
    a = (() => {
      let e = new Date();
      return (e.setMonth(e.getMonth() + 1), e.setDate(0), r(e));
    })(),
    { data: o = [] } = t({
      queryKey: [`meal-summary`, e],
      queryFn: async () => {
        let { data: t } = await n
          .from(`attendance`)
          .select(
            `breakfast_status, lunch_status, dinner_status, member_id, members(name, room_number, meal_plan)`,
          )
          .gte(`date`, e)
          .lte(`date`, a);
        return t ?? [];
      },
    }),
    s = new Map();
  return (
    o.forEach((e) => {
      let t = e.member_id,
        n = s.get(t) ?? {
          name: e.members?.name ?? ``,
          room: e.members?.room_number ?? ``,
          plan: e.members?.meal_plan ?? ``,
          breakfast: 0,
          lunch: 0,
          dinner: 0,
        };
      (e.breakfast_status === `present` && n.breakfast++,
        e.lunch_status === `present` && n.lunch++,
        e.dinner_status === `present` && n.dinner++,
        s.set(t, n));
    }),
    (0, i.jsxs)(`div`, {
      className: `p-6`,
      children: [
        (0, i.jsxs)(`header`, {
          className: `mb-6`,
          children: [
            (0, i.jsx)(`h1`, { className: `text-2xl font-bold`, children: `Meal Summary` }),
            (0, i.jsx)(`p`, {
              className: `text-sm text-muted-foreground`,
              children: `Member-wise meal count for this month`,
            }),
          ],
        }),
        (0, i.jsx)(`div`, {
          className: `overflow-hidden rounded-2xl border border-border bg-card shadow-sm`,
          children: (0, i.jsxs)(`table`, {
            className: `w-full text-sm`,
            children: [
              (0, i.jsx)(`thead`, {
                className: `bg-muted/60 text-xs uppercase text-muted-foreground`,
                children: (0, i.jsxs)(`tr`, {
                  children: [
                    (0, i.jsx)(`th`, { className: `px-4 py-3 text-left`, children: `Member` }),
                    (0, i.jsx)(`th`, { className: `px-4 py-3 text-left`, children: `Room` }),
                    (0, i.jsx)(`th`, { className: `px-4 py-3 text-left`, children: `Plan` }),
                    (0, i.jsx)(`th`, { className: `px-4 py-3 text-right`, children: `Breakfast` }),
                    (0, i.jsx)(`th`, { className: `px-4 py-3 text-right`, children: `Lunch` }),
                    (0, i.jsx)(`th`, { className: `px-4 py-3 text-right`, children: `Dinner` }),
                    (0, i.jsx)(`th`, { className: `px-4 py-3 text-right`, children: `Total` }),
                  ],
                }),
              }),
              (0, i.jsxs)(`tbody`, {
                children: [
                  Array.from(s.values()).map((e, t) =>
                    (0, i.jsxs)(
                      `tr`,
                      {
                        className: `border-t border-border`,
                        children: [
                          (0, i.jsx)(`td`, {
                            className: `px-4 py-2.5 font-medium`,
                            children: e.name,
                          }),
                          (0, i.jsx)(`td`, {
                            className: `px-4 py-2.5 text-muted-foreground`,
                            children: e.room,
                          }),
                          (0, i.jsx)(`td`, {
                            className: `px-4 py-2.5 capitalize`,
                            children: e.plan.replace(`_`, ` `),
                          }),
                          (0, i.jsx)(`td`, {
                            className: `px-4 py-2.5 text-right text-[oklch(var(--breakfast))] font-semibold`,
                            children: e.breakfast,
                          }),
                          (0, i.jsx)(`td`, {
                            className: `px-4 py-2.5 text-right text-[oklch(var(--lunch))] font-semibold`,
                            children: e.lunch,
                          }),
                          (0, i.jsx)(`td`, {
                            className: `px-4 py-2.5 text-right text-[oklch(var(--dinner))] font-semibold`,
                            children: e.dinner,
                          }),
                          (0, i.jsx)(`td`, {
                            className: `px-4 py-2.5 text-right font-bold`,
                            children: e.breakfast + e.lunch + e.dinner,
                          }),
                        ],
                      },
                      t,
                    ),
                  ),
                  s.size === 0 &&
                    (0, i.jsx)(`tr`, {
                      children: (0, i.jsx)(`td`, {
                        colSpan: 7,
                        className: `px-4 py-10 text-center text-sm text-muted-foreground`,
                        children: `No data this month yet.`,
                      }),
                    }),
                ],
              }),
            ],
          }),
        }),
      ],
    })
  );
}
export { a as component };
