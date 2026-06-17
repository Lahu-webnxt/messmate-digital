import { a as e, n as t, t as n } from "./jsx-runtime-n5LQ9ujS.js";
import { n as r } from "./QueryClientProvider-zx0Po1i8.js";
import { t as i } from "./useQuery-E-WGZ5Zp.js";
import { n as a, r as o, t as s } from "./search-Dhxg4s4A.js";
import { n as c, r as l, t as u } from "./soup-BRjjUuar.js";
import { t as d } from "./trending-up-CW1I4UnS.js";
import {
  B as f,
  G as p,
  I as m,
  L as h,
  N as g,
  P as _,
  X as v,
  t as y,
} from "./index-DBPa61gr.js";
var b = p(`calendar`, [
    [`path`, { d: `M8 2v4`, key: `1cmpym` }],
    [`path`, { d: `M16 2v4`, key: `4m81vk` }],
    [`rect`, { width: `18`, height: `18`, x: `3`, y: `4`, rx: `2`, key: `1hopcy` }],
    [`path`, { d: `M3 10h18`, key: `8toen8` }],
  ]),
  x = p(`circle-alert`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`line`, { x1: `12`, x2: `12`, y1: `8`, y2: `12`, key: `1pkeuh` }],
    [`line`, { x1: `12`, x2: `12.01`, y1: `16`, y2: `16`, key: `4dfq90` }],
  ]),
  S = p(`circle-check`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }],
  ]),
  C = p(`credit-card`, [
    [`rect`, { width: `20`, height: `14`, x: `2`, y: `5`, rx: `2`, key: `ynyp8z` }],
    [`line`, { x1: `2`, x2: `22`, y1: `10`, y2: `10`, key: `1b3vmo` }],
  ]),
  w = p(`dollar-sign`, [
    [`line`, { x1: `12`, x2: `12`, y1: `2`, y2: `22`, key: `7eqyqh` }],
    [`path`, { d: `M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6`, key: `1b0p4s` }],
  ]),
  T = p(`loader-circle`, [[`path`, { d: `M21 12a9 9 0 1 1-6.219-8.56`, key: `13zald` }]]),
  E = p(`message-square`, [
    [
      `path`,
      {
        d: `M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,
        key: `18887p`,
      },
    ],
  ]),
  D = p(`send`, [
    [
      `path`,
      {
        d: `M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z`,
        key: `1ffxy3`,
      },
    ],
    [`path`, { d: `m21.854 2.147-10.94 10.939`, key: `12cjpa` }],
  ]),
  O = e(t()),
  k = n();
function A() {
  let e = r(),
    [t, n] = (0, O.useState)(() => new Date()),
    [p, A] = (0, O.useState)(``),
    [j, M] = (0, O.useState)(() => Number(localStorage.getItem(`rate_breakfast`) ?? `50`)),
    [N, P] = (0, O.useState)(() => Number(localStorage.getItem(`rate_lunch`) ?? `80`)),
    [F, I] = (0, O.useState)(() => Number(localStorage.getItem(`rate_dinner`) ?? `80`)),
    L = () => {
      (localStorage.setItem(`rate_breakfast`, String(j)),
        localStorage.setItem(`rate_lunch`, String(N)),
        localStorage.setItem(`rate_dinner`, String(F)),
        y.success(`Rates saved successfully!`));
    },
    R = (0, O.useMemo)(
      () => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, `0`)}`,
      [t],
    ),
    z = (0, O.useMemo)(
      () => t.toLocaleDateString(`en-US`, { month: `long`, year: `numeric` }),
      [t],
    ),
    {
      data: B = [],
      error: V,
      isLoading: H,
      refetch: U,
    } = i({
      queryKey: [`bills`, R],
      queryFn: async () => {
        let { data: e, error: t } = await v
          .from(`bills`)
          .select(`*, members(name, room_number, mobile)`)
          .eq(`month`, R);
        if (t) throw t;
        return e ?? [];
      },
    }),
    W = (0, O.useMemo)(() => {
      let e = p.trim().toLowerCase();
      return e
        ? B.filter(
            (t) =>
              (t.members?.name ?? ``).toLowerCase().includes(e) ||
              (t.members?.room_number ?? ``).toLowerCase().includes(e) ||
              t.status.toLowerCase().includes(e),
          )
        : B;
    }, [B, p]),
    G = (0, O.useMemo)(() => {
      let e = 0,
        t = 0,
        n = 0,
        r = 0;
      B.forEach((i) => {
        let a = Number(i.total_amount);
        ((e += a), i.status === `paid` ? ((t += a), n++) : r++);
      });
      let i = e - t;
      return {
        totalGenerated: e,
        totalPaid: t,
        totalUnpaid: i,
        paidCount: n,
        unpaidCount: r,
        count: B.length,
      };
    }, [B]),
    K = o({
      mutationFn: async () => {
        let { data: e, error: t } = await v.from(`members`).select(`*`);
        if (t) throw t;
        if (!e || e.length === 0) throw Error(`No members found. Add members first.`);
        let n = `${R}-01`,
          r = R.split(`-`),
          i = parseInt(r[0]),
          a = parseInt(r[1]),
          o = new Date(i, a, 0).getDate(),
          s = `${R}-${String(o).padStart(2, `0`)}`,
          { data: c, error: l } = await v
            .from(`attendance`)
            .select(`*`)
            .gte(`date`, n)
            .lte(`date`, s);
        if (l) throw l;
        let u = e.map((e) => {
            let t = (c ?? []).filter((t) => t.member_id === e.id),
              n = t.filter((e) => e.breakfast_status === `present`).length,
              r = t.filter((e) => e.lunch_status === `present`).length,
              i = t.filter((e) => e.dinner_status === `present`).length,
              a = n * j + r * N + i * F,
              o = B.find((t) => t.member_id === e.id),
              s = o ? o.status : `unpaid`;
            return {
              member_id: e.id,
              month: R,
              breakfast_days: n,
              lunch_days: r,
              dinner_days: i,
              breakfast_rate: j,
              lunch_rate: N,
              dinner_rate: F,
              total_amount: a,
              status: s,
              updated_at: new Date().toISOString(),
            };
          }),
          { error: d } = await v.from(`bills`).upsert(u, { onConflict: `member_id,month` });
        if (d) throw d;
      },
      onSuccess: () => {
        (y.success(`Bills generated successfully for ${z}!`),
          e.invalidateQueries({ queryKey: [`bills`] }));
      },
      onError: (e) => {
        e.message?.includes(`relation "public.bills" does not exist`)
          ? y.error(
              `Database table 'bills' not found. Please verify you ran the Supabase SQL migration.`,
            )
          : y.error(`Error generating bills: ` + e.message);
      },
    }),
    q = o({
      mutationFn: async (e) => {
        let t = e.currentStatus === `paid` ? `unpaid` : `paid`,
          { error: n } = await v
            .from(`bills`)
            .update({ status: t, updated_at: new Date().toISOString() })
            .eq(`id`, e.id);
        if (n) throw n;
      },
      onSuccess: () => {
        (y.success(`Payment status updated!`), e.invalidateQueries({ queryKey: [`bills`] }));
      },
      onError: (e) => y.error(e.message),
    }),
    J = (e) => {
      let t = e.members?.name ?? `Member`,
        n = e.members?.mobile ?? ``,
        r = Number(e.total_amount),
        i = e.breakfast_days,
        a = e.lunch_days,
        o = e.dinner_days,
        s = n.replace(/\D/g, ``);
      if ((s.length === 10 && (s = `91` + s), !s)) {
        y.error(`Invalid mobile number.`);
        return;
      }
      let c = `Dear ${t}, your Mess Bill for ${z} is Rs. ${r}/-.\n\nSummary of days present:\n- Breakfast: ${i} days\n- Lunch: ${a} days\n- Dinner: ${o} days\n\nPlease repay the outstanding amount at your earliest convenience. Thank you!`,
        l = `https://api.whatsapp.com/send?phone=${s}&text=${encodeURIComponent(c)}`;
      window.open(l, `_blank`);
    },
    Y = (e) => {
      let t = e.members?.name ?? `Member`,
        n = e.members?.mobile ?? ``,
        r = `Dear ${t}, your Mess Bill for ${z} is Rs. ${Number(e.total_amount)}/- (B: ${e.breakfast_days}, L: ${e.lunch_days}, D: ${e.dinner_days}). Please pay at the counter. Thank you!`,
        i = `sms:${n}?body=${encodeURIComponent(r)}`;
      window.open(i, `_blank`);
    },
    X = (e) => {
      let r = new Date(t);
      (r.setMonth(r.getMonth() + e), n(r));
    },
    Z = V?.message?.includes(`relation "public.bills" does not exist`);
  return (0, k.jsxs)(`div`, {
    className: `p-6 space-y-6`,
    children: [
      (0, k.jsxs)(`header`, {
        className: `flex flex-wrap items-center justify-between gap-4`,
        children: [
          (0, k.jsxs)(`div`, {
            children: [
              (0, k.jsx)(`h1`, {
                className: `text-2xl font-bold tracking-tight`,
                children: `Monthly Billing`,
              }),
              (0, k.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: `Count present days, calculate charges, and send payment notifications.`,
              }),
            ],
          }),
          (0, k.jsxs)(`div`, {
            className: `flex items-center gap-2`,
            children: [
              (0, k.jsxs)(_, {
                variant: `outline`,
                size: `icon`,
                onClick: () => X(-1),
                children: [(0, k.jsx)(b, { className: `h-4 w-4 mr-0.5` }), `-`],
              }),
              (0, k.jsx)(`span`, {
                className: `text-sm font-semibold px-2 min-w-[120px] text-center`,
                children: z,
              }),
              (0, k.jsxs)(_, {
                variant: `outline`,
                size: `icon`,
                onClick: () => X(1),
                children: [(0, k.jsx)(b, { className: `h-4 w-4 ml-0.5` }), `+`],
              }),
            ],
          }),
        ],
      }),
      Z &&
        (0, k.jsxs)(`div`, {
          className: `flex items-start gap-3 rounded-2xl border border-destructive/20 bg-destructive/5 p-4 text-destructive`,
          children: [
            (0, k.jsx)(x, { className: `h-5 w-5 shrink-0 mt-0.5` }),
            (0, k.jsxs)(`div`, {
              className: `text-sm`,
              children: [
                (0, k.jsx)(`h3`, {
                  className: `font-bold`,
                  children: `Supabase Database Setup Required`,
                }),
                (0, k.jsxs)(`p`, {
                  className: `mt-1 opacity-90`,
                  children: [
                    `The `,
                    (0, k.jsx)(`code`, { children: `bills` }),
                    ` table does not exist in your Supabase database yet. Please run the SQL migration script provided in the approved implementation plan within your Supabase SQL Editor.`,
                  ],
                }),
              ],
            }),
          ],
        }),
      (0, k.jsxs)(`div`, {
        className: `grid gap-6 md:grid-cols-[320px_1fr]`,
        children: [
          (0, k.jsxs)(`section`, {
            className: `rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4`,
            children: [
              (0, k.jsxs)(`h2`, {
                className: `text-base font-bold flex items-center gap-2`,
                children: [
                  (0, k.jsx)(C, { className: `h-4.5 w-4.5 text-primary` }),
                  ` Meal Rates (Rs.)`,
                ],
              }),
              (0, k.jsx)(`p`, {
                className: `text-xs text-muted-foreground`,
                children: `Adjust the daily charges per meal below. Click save to update rate definitions.`,
              }),
              (0, k.jsxs)(`div`, {
                className: `space-y-3 pt-2`,
                children: [
                  (0, k.jsxs)(`div`, {
                    className: `grid grid-cols-[100px_1fr] items-center gap-3`,
                    children: [
                      (0, k.jsxs)(`span`, {
                        className: `text-xs font-semibold flex items-center gap-1.5 text-amber-600`,
                        children: [(0, k.jsx)(l, { className: `h-3.5 w-3.5` }), ` Breakfast`],
                      }),
                      (0, k.jsx)(g, {
                        type: `number`,
                        value: j,
                        onChange: (e) => M(Math.max(0, parseInt(e.target.value) || 0)),
                        className: `h-9 font-mono text-sm text-right`,
                      }),
                    ],
                  }),
                  (0, k.jsxs)(`div`, {
                    className: `grid grid-cols-[100px_1fr] items-center gap-3`,
                    children: [
                      (0, k.jsxs)(`span`, {
                        className: `text-xs font-semibold flex items-center gap-1.5 text-orange-600`,
                        children: [(0, k.jsx)(u, { className: `h-3.5 w-3.5` }), ` Lunch`],
                      }),
                      (0, k.jsx)(g, {
                        type: `number`,
                        value: N,
                        onChange: (e) => P(Math.max(0, parseInt(e.target.value) || 0)),
                        className: `h-9 font-mono text-sm text-right`,
                      }),
                    ],
                  }),
                  (0, k.jsxs)(`div`, {
                    className: `grid grid-cols-[100px_1fr] items-center gap-3`,
                    children: [
                      (0, k.jsxs)(`span`, {
                        className: `text-xs font-semibold flex items-center gap-1.5 text-blue-600`,
                        children: [(0, k.jsx)(c, { className: `h-3.5 w-3.5` }), ` Dinner`],
                      }),
                      (0, k.jsx)(g, {
                        type: `number`,
                        value: F,
                        onChange: (e) => I(Math.max(0, parseInt(e.target.value) || 0)),
                        className: `h-9 font-mono text-sm text-right`,
                      }),
                    ],
                  }),
                ],
              }),
              (0, k.jsxs)(`div`, {
                className: `flex gap-2 pt-2`,
                children: [
                  (0, k.jsx)(_, {
                    size: `sm`,
                    onClick: L,
                    className: `flex-1`,
                    children: `Save Rates`,
                  }),
                  (0, k.jsxs)(_, {
                    size: `sm`,
                    variant: `outline`,
                    onClick: () => K.mutate(),
                    disabled: K.isPending || Z,
                    className: `flex-1 gap-1.5`,
                    children: [
                      K.isPending
                        ? (0, k.jsx)(T, { className: `h-3.5 w-3.5 animate-spin` })
                        : (0, k.jsx)(f, { className: `h-3.5 w-3.5` }),
                      `Generate Bills`,
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, k.jsxs)(`section`, {
            className: `grid gap-4 sm:grid-cols-3`,
            children: [
              (0, k.jsxs)(`div`, {
                className: `rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between`,
                children: [
                  (0, k.jsxs)(`div`, {
                    className: `flex items-center justify-between`,
                    children: [
                      (0, k.jsxs)(`span`, {
                        className: `text-xs uppercase font-bold text-muted-foreground tracking-wide`,
                        children: [`Total Billed (`, z, `)`],
                      }),
                      (0, k.jsx)(w, { className: `h-5 w-5 text-primary opacity-60` }),
                    ],
                  }),
                  (0, k.jsxs)(`div`, {
                    className: `mt-4`,
                    children: [
                      (0, k.jsxs)(`div`, {
                        className: `text-3xl font-extrabold font-mono`,
                        children: [`₹`, G.totalGenerated],
                      }),
                      (0, k.jsxs)(`p`, {
                        className: `text-xs text-muted-foreground mt-1`,
                        children: [`Generated invoices for `, G.count, ` members`],
                      }),
                    ],
                  }),
                ],
              }),
              (0, k.jsxs)(`div`, {
                className: `rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between`,
                children: [
                  (0, k.jsxs)(`div`, {
                    className: `flex items-center justify-between`,
                    children: [
                      (0, k.jsx)(`span`, {
                        className: `text-xs uppercase font-bold text-success tracking-wide`,
                        children: `Received Payments`,
                      }),
                      (0, k.jsx)(S, { className: `h-5 w-5 text-success opacity-60` }),
                    ],
                  }),
                  (0, k.jsxs)(`div`, {
                    className: `mt-4`,
                    children: [
                      (0, k.jsxs)(`div`, {
                        className: `text-3xl font-extrabold font-mono text-success`,
                        children: [`₹`, G.totalPaid],
                      }),
                      (0, k.jsxs)(`p`, {
                        className: `text-xs text-muted-foreground mt-1`,
                        children: [G.paidCount, ` of `, G.count, ` bills marked paid`],
                      }),
                    ],
                  }),
                ],
              }),
              (0, k.jsxs)(`div`, {
                className: `rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between`,
                children: [
                  (0, k.jsxs)(`div`, {
                    className: `flex items-center justify-between`,
                    children: [
                      (0, k.jsx)(`span`, {
                        className: `text-xs uppercase font-bold text-destructive tracking-wide`,
                        children: `Pending Collection`,
                      }),
                      (0, k.jsx)(d, { className: `h-5 w-5 text-destructive opacity-60` }),
                    ],
                  }),
                  (0, k.jsxs)(`div`, {
                    className: `mt-4`,
                    children: [
                      (0, k.jsxs)(`div`, {
                        className: `text-3xl font-extrabold font-mono text-destructive`,
                        children: [`₹`, G.totalUnpaid],
                      }),
                      (0, k.jsxs)(`p`, {
                        className: `text-xs text-muted-foreground mt-1`,
                        children: [G.unpaidCount, ` members pending payment`],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, k.jsxs)(`section`, {
        className: `rounded-2xl border border-border bg-card shadow-sm overflow-hidden flex flex-col`,
        children: [
          (0, k.jsxs)(`div`, {
            className: `p-4 border-b border-border flex flex-wrap items-center gap-3 justify-between bg-muted/20`,
            children: [
              (0, k.jsxs)(`div`, {
                className: `relative w-80`,
                children: [
                  (0, k.jsx)(s, {
                    className: `pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`,
                  }),
                  (0, k.jsx)(g, {
                    value: p,
                    onChange: (e) => A(e.target.value),
                    placeholder: `Search member, room, or payment status...`,
                    className: `h-9 pl-9`,
                  }),
                ],
              }),
              (0, k.jsxs)(`div`, {
                className: `text-xs text-muted-foreground`,
                children: [
                  `Displaying `,
                  (0, k.jsx)(`span`, {
                    className: `font-semibold text-foreground`,
                    children: W.length,
                  }),
                  ` bills`,
                ],
              }),
            ],
          }),
          (0, k.jsx)(`div`, {
            className: `overflow-x-auto`,
            children: (0, k.jsxs)(`table`, {
              className: `w-full text-sm`,
              children: [
                (0, k.jsx)(`thead`, {
                  className: `bg-muted/40 text-xs uppercase text-muted-foreground font-semibold border-b border-border`,
                  children: (0, k.jsxs)(`tr`, {
                    children: [
                      (0, k.jsx)(`th`, { className: `px-4 py-3 text-left`, children: `Member` }),
                      (0, k.jsx)(`th`, { className: `px-4 py-3 text-left`, children: `Room` }),
                      (0, k.jsx)(`th`, {
                        className: `px-4 py-3 text-right`,
                        children: `Breakfast`,
                      }),
                      (0, k.jsx)(`th`, { className: `px-4 py-3 text-right`, children: `Lunch` }),
                      (0, k.jsx)(`th`, { className: `px-4 py-3 text-right`, children: `Dinner` }),
                      (0, k.jsx)(`th`, {
                        className: `px-4 py-3 text-right`,
                        children: `Total Amount`,
                      }),
                      (0, k.jsx)(`th`, {
                        className: `px-4 py-3 text-center`,
                        children: `Payment Status`,
                      }),
                      (0, k.jsx)(`th`, {
                        className: `px-4 py-3 text-center`,
                        children: `Alert Repayment`,
                      }),
                    ],
                  }),
                }),
                (0, k.jsxs)(`tbody`, {
                  className: `divide-y divide-border`,
                  children: [
                    W.map((e) => {
                      let t = Number(e.total_amount),
                        n = e.status === `paid`;
                      return (0, k.jsxs)(
                        `tr`,
                        {
                          className: `hover:bg-muted/30 transition-colors`,
                          children: [
                            (0, k.jsx)(`td`, {
                              className: `px-4 py-3 font-semibold`,
                              children: e.members?.name,
                            }),
                            (0, k.jsx)(`td`, {
                              className: `px-4 py-3 text-muted-foreground`,
                              children: e.members?.room_number,
                            }),
                            (0, k.jsxs)(`td`, {
                              className: `px-4 py-3 text-right font-mono text-xs`,
                              children: [e.breakfast_days, ` days`],
                            }),
                            (0, k.jsxs)(`td`, {
                              className: `px-4 py-3 text-right font-mono text-xs`,
                              children: [e.lunch_days, ` days`],
                            }),
                            (0, k.jsxs)(`td`, {
                              className: `px-4 py-3 text-right font-mono text-xs`,
                              children: [e.dinner_days, ` days`],
                            }),
                            (0, k.jsxs)(`td`, {
                              className: `px-4 py-3 text-right font-bold font-mono`,
                              children: [`₹`, t],
                            }),
                            (0, k.jsx)(`td`, {
                              className: `px-4 py-3 text-center`,
                              children: (0, k.jsxs)(`button`, {
                                onClick: () => q.mutate({ id: e.id, currentStatus: e.status }),
                                disabled: q.isPending,
                                className: m(
                                  `inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer`,
                                  n
                                    ? `bg-success/10 text-success border-success/20 hover:bg-success/20`
                                    : `bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20`,
                                ),
                                title: `Click to mark as ${n ? `Unpaid` : `Paid`}`,
                                children: [
                                  n
                                    ? (0, k.jsx)(a, { className: `h-3 w-3` })
                                    : (0, k.jsx)(h, { className: `h-3 w-3` }),
                                  n ? `Paid` : `Unpaid`,
                                ],
                              }),
                            }),
                            (0, k.jsx)(`td`, {
                              className: `px-4 py-3 text-center`,
                              children: (0, k.jsxs)(`div`, {
                                className: `flex items-center justify-center gap-1.5`,
                                children: [
                                  (0, k.jsxs)(_, {
                                    size: `xs`,
                                    variant: `ghost`,
                                    onClick: () => J(e),
                                    className: `text-success hover:bg-success/10 hover:text-success gap-1 text-[11px] h-7 px-2.5 rounded-lg border border-transparent hover:border-success/20`,
                                    title: `Send reminder via WhatsApp`,
                                    children: [
                                      (0, k.jsx)(E, { className: `h-3 w-3` }),
                                      ` WhatsApp`,
                                    ],
                                  }),
                                  (0, k.jsxs)(_, {
                                    size: `xs`,
                                    variant: `ghost`,
                                    onClick: () => Y(e),
                                    className: `text-primary hover:bg-primary/10 hover:text-primary gap-1 text-[11px] h-7 px-2.5 rounded-lg border border-transparent hover:border-primary/20`,
                                    title: `Send reminder via SMS`,
                                    children: [
                                      (0, k.jsx)(D, { className: `h-3 w-3` }),
                                      ` Text SMS`,
                                    ],
                                  }),
                                ],
                              }),
                            }),
                          ],
                        },
                        e.id,
                      );
                    }),
                    W.length === 0 &&
                      !H &&
                      (0, k.jsx)(`tr`, {
                        children: (0, k.jsx)(`td`, {
                          colSpan: 8,
                          className: `px-4 py-12 text-center text-sm text-muted-foreground`,
                          children:
                            B.length === 0
                              ? `No bills generated for ${z} yet. Click "Generate Bills" to calculate invoices.`
                              : `No matching records found.`,
                        }),
                      }),
                    H &&
                      (0, k.jsx)(`tr`, {
                        children: (0, k.jsxs)(`td`, {
                          colSpan: 8,
                          className: `px-4 py-12 text-center text-sm text-muted-foreground`,
                          children: [
                            (0, k.jsx)(T, {
                              className: `h-5 w-5 animate-spin mx-auto text-primary`,
                            }),
                            (0, k.jsx)(`span`, {
                              className: `mt-2 block text-xs`,
                              children: `Loading bills data...`,
                            }),
                          ],
                        }),
                      }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
export { A as component };
