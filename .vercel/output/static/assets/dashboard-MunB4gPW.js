import { t as e } from "./jsx-runtime-n5LQ9ujS.js";
import { t } from "./useQuery-E-WGZ5Zp.js";
import { n, r, t as i } from "./soup-BRjjUuar.js";
import { t as a } from "./trending-up-CW1I4UnS.js";
import { R as o, X as s, z as c } from "./index-DBPa61gr.js";
import { r as l } from "./format-DcNJE1Dw.js";
var u = e();
function d() {
  let e = l(new Date()),
    { data: d = [] } = t({
      queryKey: [`members`],
      queryFn: async () => (await s.from(`members`).select(`*`)).data ?? [],
    }),
    { data: f = [] } = t({
      queryKey: [`attendance`, `today`, e],
      queryFn: async () => (await s.from(`attendance`).select(`*`).eq(`date`, e)).data ?? [],
    }),
    p = f.filter((e) => e.breakfast_status === `present`).length,
    m = f.filter((e) => e.lunch_status === `present`).length,
    h = f.filter((e) => e.dinner_status === `present`).length,
    g = f.filter(
      (e) =>
        e.breakfast_status === `absent` ||
        e.lunch_status === `absent` ||
        e.dinner_status === `absent`,
    ).length,
    _ = [
      { label: `Total Members`, value: d.length, icon: c, color: `from-violet-500 to-fuchsia-500` },
      { label: `Breakfast Today`, value: p, icon: r, color: `from-yellow-400 to-amber-500` },
      { label: `Lunch Today`, value: m, icon: i, color: `from-orange-400 to-amber-500` },
      { label: `Dinner Today`, value: h, icon: n, color: `from-blue-500 to-sky-500` },
      { label: `Absent Today`, value: g, icon: a, color: `from-rose-500 to-red-500` },
    ];
  return (0, u.jsxs)(`div`, {
    className: `p-6`,
    children: [
      (0, u.jsxs)(`header`, {
        className: `mb-6`,
        children: [
          (0, u.jsx)(`h1`, { className: `text-2xl font-bold`, children: `Dashboard` }),
          (0, u.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: `Today's mess overview`,
          }),
        ],
      }),
      (0, u.jsx)(`div`, {
        className: `grid gap-4 sm:grid-cols-2 lg:grid-cols-5`,
        children: _.map((e) =>
          (0, u.jsxs)(
            `div`,
            {
              className: `grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm`,
              children: [
                (0, u.jsx)(`div`, {
                  className: `grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${e.color} text-white shadow`,
                  children: (0, u.jsx)(e.icon, { className: `h-5 w-5` }),
                }),
                (0, u.jsxs)(`div`, {
                  className: `min-w-0`,
                  children: [
                    (0, u.jsx)(`div`, {
                      className: `truncate text-3xl font-bold`,
                      children: e.value,
                    }),
                    (0, u.jsx)(`div`, {
                      className: `truncate text-xs uppercase tracking-wide text-muted-foreground`,
                      children: e.label,
                    }),
                  ],
                }),
              ],
            },
            e.label,
          ),
        ),
      }),
      (0, u.jsxs)(`div`, {
        className: `mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm`,
        children: [
          (0, u.jsxs)(`div`, {
            className: `flex items-center gap-2 text-sm font-semibold`,
            children: [
              (0, u.jsx)(o, { className: `h-4 w-4 text-primary` }),
              ` Welcome back, Mess Manager`,
            ],
          }),
          (0, u.jsx)(`p`, {
            className: `mt-2 text-sm text-muted-foreground`,
            children: `Open the Members page to mark today's attendance, search members, or review the notebook for any member.`,
          }),
        ],
      }),
    ],
  });
}
export { d as component };
