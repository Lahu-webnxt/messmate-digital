import { a as e, n as t, t as n } from "./jsx-runtime-n5LQ9ujS.js";
import {
  A as r,
  D as i,
  G as a,
  I as o,
  J as s,
  M as c,
  j as l,
  v as u,
} from "./index-DBPa61gr.js";
import { n as d, t as f } from "./label-jOfWP0Go.js";
var p = a(`moon`, [
    [
      `path`,
      {
        d: `M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,
        key: `kfwtm`,
      },
    ],
  ]),
  m = a(`sun`, [
    [`circle`, { cx: `12`, cy: `12`, r: `4`, key: `4exip2` }],
    [`path`, { d: `M12 2v2`, key: `tus03m` }],
    [`path`, { d: `M12 20v2`, key: `1lh1kg` }],
    [`path`, { d: `m4.93 4.93 1.41 1.41`, key: `149t6j` }],
    [`path`, { d: `m17.66 17.66 1.41 1.41`, key: `ptbguv` }],
    [`path`, { d: `M2 12h2`, key: `1t8f8n` }],
    [`path`, { d: `M20 12h2`, key: `1q8mjw` }],
    [`path`, { d: `m6.34 17.66-1.41 1.41`, key: `1m8zz5` }],
    [`path`, { d: `m19.07 4.93-1.41 1.41`, key: `1shlcs` }],
  ]),
  h = e(t(), 1),
  g = n(),
  _ = `Switch`,
  [v, y] = r(_),
  [b, x] = v(_);
function S(e) {
  let {
      __scopeSwitch: t,
      checked: n,
      children: r,
      defaultChecked: a,
      disabled: o,
      form: s,
      name: c,
      onCheckedChange: l,
      required: u,
      value: d = `on`,
      internal_do_not_use_render: f,
    } = e,
    [p, m] = i({ prop: n, defaultProp: a ?? !1, onChange: l, caller: _ }),
    [v, y] = h.useState(null),
    [x, S] = h.useState(null),
    C = {
      checked: p,
      setChecked: m,
      disabled: o,
      control: v,
      setControl: y,
      name: c,
      form: s,
      value: d,
      hasConsumerStoppedPropagationRef: h.useRef(!1),
      required: u,
      defaultChecked: a,
      isFormControl: v ? !!s || !!v.closest(`form`) : !0,
      bubbleInput: x,
      setBubbleInput: S,
    };
  return (0, g.jsx)(b, { scope: t, ...C, children: A(f) ? f(C) : r });
}
var C = `SwitchTrigger`,
  w = h.forwardRef(({ __scopeSwitch: e, onClick: t, ...n }, r) => {
    let {
        value: i,
        disabled: a,
        checked: o,
        required: u,
        setControl: d,
        setChecked: f,
        hasConsumerStoppedPropagationRef: p,
        isFormControl: m,
        bubbleInput: h,
      } = x(C, e),
      _ = s(r, d);
    return (0, g.jsx)(c.button, {
      type: `button`,
      role: `switch`,
      "aria-checked": o,
      "aria-required": u,
      "data-state": j(o),
      "data-disabled": a ? `` : void 0,
      disabled: a,
      value: i,
      ...n,
      ref: _,
      onClick: l(t, (e) => {
        (f((e) => !e),
          h && m && ((p.current = e.isPropagationStopped()), p.current || e.stopPropagation()));
      }),
    });
  });
w.displayName = C;
var T = h.forwardRef((e, t) => {
  let {
    __scopeSwitch: n,
    name: r,
    checked: i,
    defaultChecked: a,
    required: o,
    disabled: s,
    value: c,
    onCheckedChange: l,
    form: u,
    ...d
  } = e;
  return (0, g.jsx)(S, {
    __scopeSwitch: n,
    checked: i,
    defaultChecked: a,
    disabled: s,
    required: o,
    onCheckedChange: l,
    name: r,
    form: u,
    value: c,
    internal_do_not_use_render: ({ isFormControl: e }) =>
      (0, g.jsxs)(g.Fragment, {
        children: [
          (0, g.jsx)(w, { ...d, ref: t, __scopeSwitch: n }),
          e && (0, g.jsx)(k, { __scopeSwitch: n }),
        ],
      }),
  });
});
T.displayName = _;
var E = `SwitchThumb`,
  D = h.forwardRef((e, t) => {
    let { __scopeSwitch: n, ...r } = e,
      i = x(E, n);
    return (0, g.jsx)(c.span, {
      "data-state": j(i.checked),
      "data-disabled": i.disabled ? `` : void 0,
      ...r,
      ref: t,
    });
  });
D.displayName = E;
var O = `SwitchBubbleInput`,
  k = h.forwardRef(({ __scopeSwitch: e, ...t }, n) => {
    let {
        control: r,
        hasConsumerStoppedPropagationRef: i,
        checked: a,
        defaultChecked: o,
        required: l,
        disabled: f,
        name: p,
        value: m,
        form: _,
        bubbleInput: v,
        setBubbleInput: y,
      } = x(O, e),
      b = s(n, y),
      S = d(a),
      C = u(r);
    h.useEffect(() => {
      let e = v;
      if (!e) return;
      let t = window.HTMLInputElement.prototype,
        n = Object.getOwnPropertyDescriptor(t, `checked`).set,
        r = !i.current;
      if (S !== a && n) {
        let t = new Event(`click`, { bubbles: r });
        (n.call(e, a), e.dispatchEvent(t));
      }
    }, [v, S, a, i]);
    let w = h.useRef(a);
    return (0, g.jsx)(c.input, {
      type: `checkbox`,
      "aria-hidden": !0,
      defaultChecked: o ?? w.current,
      required: l,
      disabled: f,
      name: p,
      value: m,
      form: _,
      ...t,
      tabIndex: -1,
      ref: b,
      style: {
        ...t.style,
        ...C,
        position: `absolute`,
        pointerEvents: `none`,
        opacity: 0,
        margin: 0,
        transform: `translateX(-100%)`,
      },
    });
  });
k.displayName = O;
function A(e) {
  return typeof e == `function`;
}
function j(e) {
  return e ? `checked` : `unchecked`;
}
var M = h.forwardRef(({ className: e, ...t }, n) =>
  (0, g.jsx)(T, {
    className: o(
      `peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input`,
      e,
    ),
    ...t,
    ref: n,
    children: (0, g.jsx)(D, {
      className: o(
        `pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0`,
      ),
    }),
  }),
);
M.displayName = T.displayName;
function N() {
  let [e, t] = (0, h.useState)(!1);
  return (
    (0, h.useEffect)(() => {
      let e = typeof window < `u` && localStorage.getItem(`theme`) === `dark`;
      (t(e), document.documentElement.classList.toggle(`dark`, e));
    }, []),
    (0, g.jsxs)(`div`, {
      className: `p-6`,
      children: [
        (0, g.jsxs)(`header`, {
          className: `mb-6`,
          children: [
            (0, g.jsx)(`h1`, { className: `text-2xl font-bold`, children: `Settings` }),
            (0, g.jsx)(`p`, {
              className: `text-sm text-muted-foreground`,
              children: `Personalize MessMate`,
            }),
          ],
        }),
        (0, g.jsx)(`div`, {
          className: `max-w-lg rounded-2xl border border-border bg-card p-6 shadow-sm`,
          children: (0, g.jsxs)(`div`, {
            className: `flex items-center justify-between`,
            children: [
              (0, g.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [
                  e
                    ? (0, g.jsx)(p, { className: `h-5 w-5` })
                    : (0, g.jsx)(m, { className: `h-5 w-5` }),
                  (0, g.jsxs)(`div`, {
                    children: [
                      (0, g.jsx)(f, { className: `text-base`, children: `Dark mode` }),
                      (0, g.jsx)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: `Switch the entire app to a darker theme.`,
                      }),
                    ],
                  }),
                ],
              }),
              (0, g.jsx)(M, {
                checked: e,
                onCheckedChange: (e) => {
                  (t(e),
                    document.documentElement.classList.toggle(`dark`, e),
                    localStorage.setItem(`theme`, e ? `dark` : `light`));
                },
              }),
            ],
          }),
        }),
      ],
    })
  );
}
export { N as component };
