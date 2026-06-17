import { a as e, i as t, n, t as r } from "./jsx-runtime-n5LQ9ujS.js";
import { n as i } from "./QueryClientProvider-zx0Po1i8.js";
import { t as a } from "./useQuery-E-WGZ5Zp.js";
import { n as o, r as s, t as c } from "./search-Dhxg4s4A.js";
import { n as l, r as u, t as d } from "./soup-BRjjUuar.js";
import { t as f } from "./file-down-_eusmPVk.js";
import {
  A as p,
  C as m,
  D as h,
  E as g,
  F as _,
  G as v,
  I as y,
  J as b,
  L as x,
  M as S,
  N as C,
  O as w,
  P as T,
  Q as E,
  R as ee,
  S as D,
  T as O,
  V as k,
  W as A,
  X as j,
  _ as M,
  a as N,
  b as P,
  c as F,
  d as I,
  f as L,
  g as te,
  h as ne,
  i as re,
  j as R,
  k as z,
  l as ie,
  m as ae,
  n as oe,
  o as se,
  p as ce,
  q as le,
  r as ue,
  s as de,
  t as fe,
  u as pe,
  w as me,
  x as he,
  y as ge,
} from "./index-DBPa61gr.js";
import { i as _e, n as ve, r as ye, t as be } from "./format-DcNJE1Dw.js";
import { n as xe, t as Se } from "./label-jOfWP0Go.js";
var Ce = v(`calendar-days`, [
    [`path`, { d: `M8 2v4`, key: `1cmpym` }],
    [`path`, { d: `M16 2v4`, key: `4m81vk` }],
    [`rect`, { width: `18`, height: `18`, x: `3`, y: `4`, rx: `2`, key: `1hopcy` }],
    [`path`, { d: `M3 10h18`, key: `8toen8` }],
    [`path`, { d: `M8 14h.01`, key: `6423bh` }],
    [`path`, { d: `M12 14h.01`, key: `1etili` }],
    [`path`, { d: `M16 14h.01`, key: `1gbofw` }],
    [`path`, { d: `M8 18h.01`, key: `lrp35t` }],
    [`path`, { d: `M12 18h.01`, key: `mhygvu` }],
    [`path`, { d: `M16 18h.01`, key: `kzsmim` }],
  ]),
  we = v(`check-check`, [
    [`path`, { d: `M18 6 7 17l-5-5`, key: `116fxf` }],
    [`path`, { d: `m22 10-7.5 7.5L13 16`, key: `ke71qq` }],
  ]),
  Te = v(`chevron-left`, [[`path`, { d: `m15 18-6-6 6-6`, key: `1wnfg3` }]]),
  Ee = v(`chevron-right`, [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]]),
  De = v(`chevron-up`, [[`path`, { d: `m18 15-6-6-6 6`, key: `153udz` }]]),
  Oe = v(`ellipsis-vertical`, [
    [`circle`, { cx: `12`, cy: `12`, r: `1`, key: `41hilf` }],
    [`circle`, { cx: `12`, cy: `5`, r: `1`, key: `gxeob9` }],
    [`circle`, { cx: `12`, cy: `19`, r: `1`, key: `lyex9k` }],
  ]),
  ke = v(`funnel`, [
    [
      `path`,
      {
        d: `M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z`,
        key: `sc7q7i`,
      },
    ],
  ]),
  Ae = v(`minus`, [[`path`, { d: `M5 12h14`, key: `1ays0h` }]]),
  je = v(`phone`, [
    [
      `path`,
      {
        d: `M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,
        key: `9njp5v`,
      },
    ],
  ]),
  Me = v(`plus`, [
    [`path`, { d: `M5 12h14`, key: `1ays0h` }],
    [`path`, { d: `M12 5v14`, key: `s699le` }],
  ]),
  B = e(n(), 1),
  V = r(),
  Ne = `Popover`,
  [Pe, Fe] = p(Ne, [M]),
  Ie = M(),
  [Le, Re] = Pe(Ne),
  ze = (e) => {
    let {
        __scopePopover: t,
        children: n,
        open: r,
        defaultOpen: i,
        onOpenChange: a,
        modal: o = !1,
      } = e,
      s = Ie(t),
      c = B.useRef(null),
      [l, u] = B.useState(!1),
      [d, f] = h({ prop: r, defaultProp: i ?? !1, onChange: a, caller: Ne });
    return (0, V.jsx)(te, {
      ...s,
      children: (0, V.jsx)(Le, {
        scope: t,
        contentId: w(),
        triggerRef: c,
        open: d,
        onOpenChange: f,
        onOpenToggle: B.useCallback(() => f((e) => !e), [f]),
        hasCustomAnchor: l,
        onCustomAnchorAdd: B.useCallback(() => u(!0), []),
        onCustomAnchorRemove: B.useCallback(() => u(!1), []),
        modal: o,
        children: n,
      }),
    });
  };
ze.displayName = Ne;
var Be = `PopoverAnchor`,
  Ve = B.forwardRef((e, t) => {
    let { __scopePopover: n, ...r } = e,
      i = Re(Be, n),
      a = Ie(n),
      { onCustomAnchorAdd: o, onCustomAnchorRemove: s } = i;
    return (B.useEffect(() => (o(), () => s()), [o, s]), (0, V.jsx)(ce, { ...a, ...r, ref: t }));
  });
Ve.displayName = Be;
var He = `PopoverTrigger`,
  Ue = B.forwardRef((e, t) => {
    let { __scopePopover: n, ...r } = e,
      i = Re(He, n),
      a = Ie(n),
      o = b(t, i.triggerRef),
      s = (0, V.jsx)(S.button, {
        type: `button`,
        "aria-haspopup": `dialog`,
        "aria-expanded": i.open,
        "aria-controls": i.open ? i.contentId : void 0,
        "data-state": it(i.open),
        ...r,
        ref: o,
        onClick: R(e.onClick, i.onOpenToggle),
      });
    return i.hasCustomAnchor ? s : (0, V.jsx)(ce, { asChild: !0, ...a, children: s });
  });
Ue.displayName = He;
var We = `PopoverPortal`,
  [Ge, Ke] = Pe(We, { forceMount: void 0 }),
  qe = (e) => {
    let { __scopePopover: t, forceMount: n, children: r, container: i } = e,
      a = Re(We, t);
    return (0, V.jsx)(Ge, {
      scope: t,
      forceMount: n,
      children: (0, V.jsx)(D, {
        present: n || a.open,
        children: (0, V.jsx)(m, { asChild: !0, container: i, children: r }),
      }),
    });
  };
qe.displayName = We;
var Je = `PopoverContent`,
  Ye = B.forwardRef((e, t) => {
    let n = Ke(Je, e.__scopePopover),
      { forceMount: r = n.forceMount, ...i } = e,
      a = Re(Je, e.__scopePopover);
    return (0, V.jsx)(D, {
      present: r || a.open,
      children: a.modal ? (0, V.jsx)(Ze, { ...i, ref: t }) : (0, V.jsx)(Qe, { ...i, ref: t }),
    });
  });
Ye.displayName = Je;
var Xe = le(`PopoverContent.RemoveScroll`),
  Ze = B.forwardRef((e, t) => {
    let n = Re(Je, e.__scopePopover),
      r = B.useRef(null),
      i = b(t, r),
      a = B.useRef(!1);
    return (
      B.useEffect(() => {
        let e = r.current;
        if (e) return ge(e);
      }, []),
      (0, V.jsx)(P, {
        as: Xe,
        allowPinchZoom: !0,
        children: (0, V.jsx)($e, {
          ...e,
          ref: i,
          trapFocus: n.open,
          disableOutsidePointerEvents: !0,
          onCloseAutoFocus: R(e.onCloseAutoFocus, (e) => {
            (e.preventDefault(), a.current || n.triggerRef.current?.focus());
          }),
          onPointerDownOutside: R(
            e.onPointerDownOutside,
            (e) => {
              let t = e.detail.originalEvent,
                n = t.button === 0 && t.ctrlKey === !0;
              a.current = t.button === 2 || n;
            },
            { checkForDefaultPrevented: !1 },
          ),
          onFocusOutside: R(e.onFocusOutside, (e) => e.preventDefault(), {
            checkForDefaultPrevented: !1,
          }),
        }),
      })
    );
  }),
  Qe = B.forwardRef((e, t) => {
    let n = Re(Je, e.__scopePopover),
      r = B.useRef(!1),
      i = B.useRef(!1);
    return (0, V.jsx)($e, {
      ...e,
      ref: t,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      onCloseAutoFocus: (t) => {
        (e.onCloseAutoFocus?.(t),
          t.defaultPrevented || (r.current || n.triggerRef.current?.focus(), t.preventDefault()),
          (r.current = !1),
          (i.current = !1));
      },
      onInteractOutside: (t) => {
        (e.onInteractOutside?.(t),
          t.defaultPrevented ||
            ((r.current = !0), t.detail.originalEvent.type === `pointerdown` && (i.current = !0)));
        let a = t.target;
        (n.triggerRef.current?.contains(a) && t.preventDefault(),
          t.detail.originalEvent.type === `focusin` && i.current && t.preventDefault());
      },
    });
  }),
  $e = B.forwardRef((e, t) => {
    let {
        __scopePopover: n,
        trapFocus: r,
        onOpenAutoFocus: i,
        onCloseAutoFocus: a,
        disableOutsidePointerEvents: o,
        onEscapeKeyDown: s,
        onPointerDownOutside: c,
        onFocusOutside: l,
        onInteractOutside: u,
        ...d
      } = e,
      f = Re(Je, n),
      p = Ie(n);
    return (
      he(),
      (0, V.jsx)(me, {
        asChild: !0,
        loop: !0,
        trapped: r,
        onMountAutoFocus: i,
        onUnmountAutoFocus: a,
        children: (0, V.jsx)(O, {
          asChild: !0,
          disableOutsidePointerEvents: o,
          onInteractOutside: u,
          onEscapeKeyDown: s,
          onPointerDownOutside: c,
          onFocusOutside: l,
          onDismiss: () => f.onOpenChange(!1),
          deferPointerDownOutside: !0,
          children: (0, V.jsx)(ne, {
            "data-state": it(f.open),
            role: `dialog`,
            id: f.contentId,
            ...p,
            ...d,
            ref: t,
            style: {
              ...d.style,
              "--radix-popover-content-transform-origin": `var(--radix-popper-transform-origin)`,
              "--radix-popover-content-available-width": `var(--radix-popper-available-width)`,
              "--radix-popover-content-available-height": `var(--radix-popper-available-height)`,
              "--radix-popover-trigger-width": `var(--radix-popper-anchor-width)`,
              "--radix-popover-trigger-height": `var(--radix-popper-anchor-height)`,
            },
          }),
        }),
      })
    );
  }),
  et = `PopoverClose`,
  tt = B.forwardRef((e, t) => {
    let { __scopePopover: n, ...r } = e,
      i = Re(et, n);
    return (0, V.jsx)(S.button, {
      type: `button`,
      ...r,
      ref: t,
      onClick: R(e.onClick, () => i.onOpenChange(!1)),
    });
  });
tt.displayName = et;
var nt = `PopoverArrow`,
  rt = B.forwardRef((e, t) => {
    let { __scopePopover: n, ...r } = e,
      i = Ie(n);
    return (0, V.jsx)(ae, { ...i, ...r, ref: t });
  });
rt.displayName = nt;
function it(e) {
  return e ? `open` : `closed`;
}
var at = ze,
  ot = Ue,
  st = qe,
  ct = Ye,
  lt = at,
  ut = ot,
  dt = B.forwardRef(({ className: e, align: t = `center`, sideOffset: n = 4, ...r }, i) =>
    (0, V.jsx)(st, {
      children: (0, V.jsx)(ct, {
        ref: i,
        align: t,
        sideOffset: n,
        className: y(
          `z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)`,
          e,
        ),
        ...r,
      }),
    }),
  );
dt.displayName = ct.displayName;
function ft(e, t, n = `long`) {
  return new Intl.DateTimeFormat(`en-US`, { hour: `numeric`, timeZone: e, timeZoneName: n })
    .format(t)
    .split(/\s/g)
    .slice(2)
    .join(` `);
}
var pt = {},
  mt = {};
function ht(e, t) {
  try {
    let n = (pt[e] ||= new Intl.DateTimeFormat(`en-US`, {
      timeZone: e,
      timeZoneName: `longOffset`,
    }).format)(t).split(`GMT`)[1];
    return n in mt ? mt[n] : _t(n, n.split(`:`));
  } catch {
    if (e in mt) return mt[e];
    let t = e?.match(gt);
    return t ? _t(e, t.slice(1)) : NaN;
  }
}
var gt = /([+-]\d\d):?(\d\d)?/;
function _t(e, t) {
  let n = +(t[0] || 0),
    r = +(t[1] || 0),
    i = (t[2] || 0) / 60;
  return (mt[e] = n * 60 + r > 0 ? n * 60 + r + i : n * 60 - r - i);
}
var vt = class e extends Date {
    constructor(...e) {
      (super(),
        e.length > 1 && typeof e[e.length - 1] == `string` && (this.timeZone = e.pop()),
        (this.internal = new Date()),
        isNaN(ht(this.timeZone, this))
          ? this.setTime(NaN)
          : e.length
            ? typeof e[0] == `number` &&
              (e.length === 1 || (e.length === 2 && typeof e[1] != `number`))
              ? this.setTime(e[0])
              : typeof e[0] == `string`
                ? this.setTime(+new Date(e[0]))
                : e[0] instanceof Date
                  ? this.setTime(+e[0])
                  : (this.setTime(+new Date(...e)), St(this, e))
            : this.setTime(Date.now()));
    }
    static tz(t, ...n) {
      return n.length ? new e(...n, t) : new e(Date.now(), t);
    }
    withTimeZone(t) {
      return new e(+this, t);
    }
    getTimezoneOffset() {
      let e = -ht(this.timeZone, this);
      return e > 0 ? Math.floor(e) : Math.ceil(e);
    }
    setTime(e) {
      return (Date.prototype.setTime.apply(this, arguments), bt(this), +this);
    }
    [Symbol.for(`constructDateFrom`)](t) {
      return new e(+new Date(t), this.timeZone);
    }
  },
  yt = /^(get|set)(?!UTC)/;
Object.getOwnPropertyNames(Date.prototype).forEach((e) => {
  if (!yt.test(e)) return;
  let t = e.replace(yt, `$1UTC`);
  vt.prototype[t] &&
    (e.startsWith(`get`)
      ? (vt.prototype[e] = function () {
          return this.internal[t]();
        })
      : ((vt.prototype[e] = function () {
          return (Date.prototype[t].apply(this.internal, arguments), xt(this), +this);
        }),
        (vt.prototype[t] = function () {
          return (Date.prototype[t].apply(this, arguments), bt(this), +this);
        })));
});
function bt(e) {
  (e.internal.setTime(+e),
    e.internal.setUTCSeconds(e.internal.getUTCSeconds() - Math.round(-ht(e.timeZone, e) * 60)));
}
function xt(e) {
  (Date.prototype.setFullYear.call(
    e,
    e.internal.getUTCFullYear(),
    e.internal.getUTCMonth(),
    e.internal.getUTCDate(),
  ),
    Date.prototype.setHours.call(
      e,
      e.internal.getUTCHours(),
      e.internal.getUTCMinutes(),
      e.internal.getUTCSeconds(),
      e.internal.getUTCMilliseconds(),
    ),
    St(e));
}
function St(e, t) {
  let n = Array.isArray(t) ? Ct(t) : +e.internal,
    r = ht(e.timeZone, e),
    i = r > 0 ? Math.floor(r) : Math.ceil(r),
    a = new Date(+e);
  a.setUTCHours(a.getUTCHours() - 1);
  let o = -new Date(+e).getTimezoneOffset(),
    s = -new Date(+a).getTimezoneOffset(),
    c = o - s,
    l = o;
  if (
    c &&
    o !== i &&
    Date.prototype.getHours.apply(e) !== (Array.isArray(t) ? t[3] || 0 : e.internal.getUTCHours())
  ) {
    let t = new Date(+e),
      n = o - i;
    n && t.setUTCMinutes(t.getUTCMinutes() + n);
    let r = ht(e.timeZone, t);
    (r > 0 ? Math.floor(r) : Math.ceil(r)) === i && (l = s);
  }
  let u = l - i;
  u && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + u);
  let d = new Date(+e);
  d.setUTCSeconds(0);
  let f = o > 0 ? d.getSeconds() : (d.getSeconds() - 60) % 60,
    p = Math.round(-(ht(e.timeZone, e) * 60)) % 60;
  (p || f) && Date.prototype.setUTCSeconds.call(e, Date.prototype.getUTCSeconds.call(e) + p + f);
  let m = ht(e.timeZone, e),
    h = m > 0 ? Math.floor(m) : Math.ceil(m),
    g = -new Date(+e).getTimezoneOffset() - h,
    _ = h !== i,
    v = g - u,
    y = h - i,
    b = n - h * 60 * 1e3,
    x = y > 0 && wt(e) - n === y * 60 * 1e3 && wt(e, b) !== n;
  if (_ && v && !x) {
    Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + v);
    let t = ht(e.timeZone, e),
      n = h - (t > 0 ? Math.floor(t) : Math.ceil(t));
    n && v < 0 && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + n);
  }
  bt(e);
  let S = (t ? n : n + p * 1e3) - +e.internal;
  S && Math.abs(S) < 1800 * 1e3 && (Date.prototype.setTime.call(e, +e + S), bt(e));
}
function Ct(e) {
  return Date.UTC(e[0], e.length > 1 ? e[1] : 0, e.length > 2 ? e[2] : 1, ...e.slice(3));
}
function wt(e, t) {
  let n = new Date(t ?? +e);
  return (n.setUTCSeconds(n.getUTCSeconds() - Math.round(-ht(e.timeZone, n) * 60)), +n);
}
var H = class e extends vt {
    static tz(t, ...n) {
      return n.length ? new e(...n, t) : new e(Date.now(), t);
    }
    toISOString() {
      let [e, t, n] = this.tzComponents(),
        r = `${e}${t}:${n}`;
      return this.internal.toISOString().slice(0, -1) + r;
    }
    toString() {
      return `${this.toDateString()} ${this.toTimeString()}`;
    }
    toDateString() {
      let [e, t, n, r] = this.internal.toUTCString().split(` `);
      return `${e?.slice(0, -1)} ${n} ${t} ${r}`;
    }
    toTimeString() {
      let e = this.internal.toUTCString().split(` `)[4],
        [t, n, r] = this.tzComponents();
      return `${e} GMT${t}${n}${r} (${ft(this.timeZone, this)})`;
    }
    toLocaleString(e, t) {
      return Date.prototype.toLocaleString.call(this, e, {
        ...t,
        timeZone: t?.timeZone || this.timeZone,
      });
    }
    toLocaleDateString(e, t) {
      return Date.prototype.toLocaleDateString.call(this, e, {
        ...t,
        timeZone: t?.timeZone || this.timeZone,
      });
    }
    toLocaleTimeString(e, t) {
      return Date.prototype.toLocaleTimeString.call(this, e, {
        ...t,
        timeZone: t?.timeZone || this.timeZone,
      });
    }
    tzComponents() {
      let e = this.getTimezoneOffset();
      return [
        e > 0 ? `-` : `+`,
        String(Math.floor(Math.abs(e) / 60)).padStart(2, `0`),
        String(Math.abs(e) % 60).padStart(2, `0`),
      ];
    }
    withTimeZone(t) {
      return new e(+this, t);
    }
    [Symbol.for(`constructDateFrom`)](t) {
      return new e(+new Date(t), this.timeZone);
    }
  },
  Tt = 365.2425,
  Et = 6048e5,
  Dt = 864e5,
  Ot = 3600 * 24;
(Ot * 7, ((Ot * Tt) / 12) * 3);
var kt = Symbol.for(`constructDateFrom`);
function U(e, t) {
  return typeof e == `function`
    ? e(t)
    : e && typeof e == `object` && kt in e
      ? e[kt](t)
      : e instanceof Date
        ? new e.constructor(t)
        : new Date(t);
}
function W(e, t) {
  return U(t || e, e);
}
function At(e, t, n) {
  let r = W(e, n?.in);
  return isNaN(t) ? U(n?.in || e, NaN) : (t && r.setDate(r.getDate() + t), r);
}
function jt(e, t, n) {
  let r = W(e, n?.in);
  if (isNaN(t)) return U(n?.in || e, NaN);
  if (!t) return r;
  let i = r.getDate(),
    a = U(n?.in || e, r.getTime());
  return (
    a.setMonth(r.getMonth() + t + 1, 0),
    i >= a.getDate() ? a : (r.setFullYear(a.getFullYear(), a.getMonth(), i), r)
  );
}
var Mt = {};
function Nt() {
  return Mt;
}
function Pt(e, t) {
  let n = Nt(),
    r =
      t?.weekStartsOn ??
      t?.locale?.options?.weekStartsOn ??
      n.weekStartsOn ??
      n.locale?.options?.weekStartsOn ??
      0,
    i = W(e, t?.in),
    a = i.getDay(),
    o = (a < r ? 7 : 0) + a - r;
  return (i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i);
}
function Ft(e, t) {
  return Pt(e, { ...t, weekStartsOn: 1 });
}
function It(e, t) {
  let n = W(e, t?.in),
    r = n.getFullYear(),
    i = U(n, 0);
  (i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0));
  let a = Ft(i),
    o = U(n, 0);
  (o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0));
  let s = Ft(o);
  return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
function Lt(e) {
  let t = W(e),
    n = new Date(
      Date.UTC(
        t.getFullYear(),
        t.getMonth(),
        t.getDate(),
        t.getHours(),
        t.getMinutes(),
        t.getSeconds(),
        t.getMilliseconds(),
      ),
    );
  return (n.setUTCFullYear(t.getFullYear()), e - +n);
}
function Rt(e, ...t) {
  let n = U.bind(null, e || t.find((e) => typeof e == `object`));
  return t.map(n);
}
function zt(e, t) {
  let n = W(e, t?.in);
  return (n.setHours(0, 0, 0, 0), n);
}
function Bt(e, t, n) {
  let [r, i] = Rt(n?.in, e, t),
    a = zt(r),
    o = zt(i),
    s = +a - Lt(a),
    c = +o - Lt(o);
  return Math.round((s - c) / Dt);
}
function Vt(e, t) {
  let n = It(e, t),
    r = U(t?.in || e, 0);
  return (r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), Ft(r));
}
function Ht(e, t, n) {
  return At(e, t * 7, n);
}
function Ut(e, t, n) {
  return jt(e, t * 12, n);
}
function Wt(e, t) {
  let n,
    r = t?.in;
  return (
    e.forEach((e) => {
      !r && typeof e == `object` && (r = U.bind(null, e));
      let t = W(e, r);
      (!n || n < t || isNaN(+t)) && (n = t);
    }),
    U(r, n || NaN)
  );
}
function Gt(e, t) {
  let n,
    r = t?.in;
  return (
    e.forEach((e) => {
      !r && typeof e == `object` && (r = U.bind(null, e));
      let t = W(e, r);
      (!n || n > t || isNaN(+t)) && (n = t);
    }),
    U(r, n || NaN)
  );
}
function Kt(e, t, n) {
  let [r, i] = Rt(n?.in, e, t);
  return +zt(r) == +zt(i);
}
function qt(e) {
  return (
    e instanceof Date ||
    (typeof e == `object` && Object.prototype.toString.call(e) === `[object Date]`)
  );
}
function Jt(e) {
  return !((!qt(e) && typeof e != `number`) || isNaN(+W(e)));
}
function Yt(e, t, n) {
  let [r, i] = Rt(n?.in, e, t),
    a = r.getFullYear() - i.getFullYear(),
    o = r.getMonth() - i.getMonth();
  return a * 12 + o;
}
function Xt(e, t) {
  let n = W(e, t?.in),
    r = n.getMonth();
  return (n.setFullYear(n.getFullYear(), r + 1, 0), n.setHours(23, 59, 59, 999), n);
}
function Zt(e, t) {
  let [n, r] = Rt(e, t.start, t.end);
  return { start: n, end: r };
}
function Qt(e, t) {
  let { start: n, end: r } = Zt(t?.in, e),
    i = +n > +r,
    a = i ? +n : +r,
    o = i ? r : n;
  (o.setHours(0, 0, 0, 0), o.setDate(1));
  let s = t?.step ?? 1;
  if (!s) return [];
  s < 0 && ((s = -s), (i = !i));
  let c = [];
  for (; +o <= a; ) (c.push(U(n, o)), o.setMonth(o.getMonth() + s));
  return i ? c.reverse() : c;
}
function $t(e, t) {
  let n = W(e, t?.in);
  return (n.setDate(1), n.setHours(0, 0, 0, 0), n);
}
function en(e, t) {
  let n = W(e, t?.in),
    r = n.getFullYear();
  return (n.setFullYear(r + 1, 0, 0), n.setHours(23, 59, 59, 999), n);
}
function tn(e, t) {
  let n = W(e, t?.in);
  return (n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n);
}
function nn(e, t) {
  let { start: n, end: r } = Zt(t?.in, e),
    i = +n > +r,
    a = i ? +n : +r,
    o = i ? r : n;
  (o.setHours(0, 0, 0, 0), o.setMonth(0, 1));
  let s = t?.step ?? 1;
  if (!s) return [];
  s < 0 && ((s = -s), (i = !i));
  let c = [];
  for (; +o <= a; ) (c.push(U(n, o)), o.setFullYear(o.getFullYear() + s));
  return i ? c.reverse() : c;
}
function rn(e, t) {
  let n = Nt(),
    r =
      t?.weekStartsOn ??
      t?.locale?.options?.weekStartsOn ??
      n.weekStartsOn ??
      n.locale?.options?.weekStartsOn ??
      0,
    i = W(e, t?.in),
    a = i.getDay(),
    o = (a < r ? -7 : 0) + 6 - (a - r);
  return (i.setDate(i.getDate() + o), i.setHours(23, 59, 59, 999), i);
}
function an(e, t) {
  return rn(e, { ...t, weekStartsOn: 1 });
}
var on = {
    lessThanXSeconds: { one: `less than a second`, other: `less than {{count}} seconds` },
    xSeconds: { one: `1 second`, other: `{{count}} seconds` },
    halfAMinute: `half a minute`,
    lessThanXMinutes: { one: `less than a minute`, other: `less than {{count}} minutes` },
    xMinutes: { one: `1 minute`, other: `{{count}} minutes` },
    aboutXHours: { one: `about 1 hour`, other: `about {{count}} hours` },
    xHours: { one: `1 hour`, other: `{{count}} hours` },
    xDays: { one: `1 day`, other: `{{count}} days` },
    aboutXWeeks: { one: `about 1 week`, other: `about {{count}} weeks` },
    xWeeks: { one: `1 week`, other: `{{count}} weeks` },
    aboutXMonths: { one: `about 1 month`, other: `about {{count}} months` },
    xMonths: { one: `1 month`, other: `{{count}} months` },
    aboutXYears: { one: `about 1 year`, other: `about {{count}} years` },
    xYears: { one: `1 year`, other: `{{count}} years` },
    overXYears: { one: `over 1 year`, other: `over {{count}} years` },
    almostXYears: { one: `almost 1 year`, other: `almost {{count}} years` },
  },
  sn = (e, t, n) => {
    let r,
      i = on[e];
    return (
      (r = typeof i == `string` ? i : t === 1 ? i.one : i.other.replace(`{{count}}`, t.toString())),
      n?.addSuffix ? (n.comparison && n.comparison > 0 ? `in ` + r : r + ` ago`) : r
    );
  };
function cn(e) {
  return (t = {}) => {
    let n = t.width ? String(t.width) : e.defaultWidth;
    return e.formats[n] || e.formats[e.defaultWidth];
  };
}
var ln = {
    date: cn({
      formats: {
        full: `EEEE, MMMM do, y`,
        long: `MMMM do, y`,
        medium: `MMM d, y`,
        short: `MM/dd/yyyy`,
      },
      defaultWidth: `full`,
    }),
    time: cn({
      formats: {
        full: `h:mm:ss a zzzz`,
        long: `h:mm:ss a z`,
        medium: `h:mm:ss a`,
        short: `h:mm a`,
      },
      defaultWidth: `full`,
    }),
    dateTime: cn({
      formats: {
        full: `{{date}} 'at' {{time}}`,
        long: `{{date}} 'at' {{time}}`,
        medium: `{{date}}, {{time}}`,
        short: `{{date}}, {{time}}`,
      },
      defaultWidth: `full`,
    }),
  },
  un = {
    lastWeek: `'last' eeee 'at' p`,
    yesterday: `'yesterday at' p`,
    today: `'today at' p`,
    tomorrow: `'tomorrow at' p`,
    nextWeek: `eeee 'at' p`,
    other: `P`,
  },
  dn = (e, t, n, r) => un[e];
function fn(e) {
  return (t, n) => {
    let r = n?.context ? String(n.context) : `standalone`,
      i;
    if (r === `formatting` && e.formattingValues) {
      let t = e.defaultFormattingWidth || e.defaultWidth,
        r = n?.width ? String(n.width) : t;
      i = e.formattingValues[r] || e.formattingValues[t];
    } else {
      let t = e.defaultWidth,
        r = n?.width ? String(n.width) : e.defaultWidth;
      i = e.values[r] || e.values[t];
    }
    let a = e.argumentCallback ? e.argumentCallback(t) : t;
    return i[a];
  };
}
var pn = {
  ordinalNumber: (e, t) => {
    let n = Number(e),
      r = n % 100;
    if (r > 20 || r < 10)
      switch (r % 10) {
        case 1:
          return n + `st`;
        case 2:
          return n + `nd`;
        case 3:
          return n + `rd`;
      }
    return n + `th`;
  },
  era: fn({
    values: {
      narrow: [`B`, `A`],
      abbreviated: [`BC`, `AD`],
      wide: [`Before Christ`, `Anno Domini`],
    },
    defaultWidth: `wide`,
  }),
  quarter: fn({
    values: {
      narrow: [`1`, `2`, `3`, `4`],
      abbreviated: [`Q1`, `Q2`, `Q3`, `Q4`],
      wide: [`1st quarter`, `2nd quarter`, `3rd quarter`, `4th quarter`],
    },
    defaultWidth: `wide`,
    argumentCallback: (e) => e - 1,
  }),
  month: fn({
    values: {
      narrow: [`J`, `F`, `M`, `A`, `M`, `J`, `J`, `A`, `S`, `O`, `N`, `D`],
      abbreviated: [
        `Jan`,
        `Feb`,
        `Mar`,
        `Apr`,
        `May`,
        `Jun`,
        `Jul`,
        `Aug`,
        `Sep`,
        `Oct`,
        `Nov`,
        `Dec`,
      ],
      wide: [
        `January`,
        `February`,
        `March`,
        `April`,
        `May`,
        `June`,
        `July`,
        `August`,
        `September`,
        `October`,
        `November`,
        `December`,
      ],
    },
    defaultWidth: `wide`,
  }),
  day: fn({
    values: {
      narrow: [`S`, `M`, `T`, `W`, `T`, `F`, `S`],
      short: [`Su`, `Mo`, `Tu`, `We`, `Th`, `Fr`, `Sa`],
      abbreviated: [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`],
      wide: [`Sunday`, `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`],
    },
    defaultWidth: `wide`,
  }),
  dayPeriod: fn({
    values: {
      narrow: {
        am: `a`,
        pm: `p`,
        midnight: `mi`,
        noon: `n`,
        morning: `morning`,
        afternoon: `afternoon`,
        evening: `evening`,
        night: `night`,
      },
      abbreviated: {
        am: `AM`,
        pm: `PM`,
        midnight: `midnight`,
        noon: `noon`,
        morning: `morning`,
        afternoon: `afternoon`,
        evening: `evening`,
        night: `night`,
      },
      wide: {
        am: `a.m.`,
        pm: `p.m.`,
        midnight: `midnight`,
        noon: `noon`,
        morning: `morning`,
        afternoon: `afternoon`,
        evening: `evening`,
        night: `night`,
      },
    },
    defaultWidth: `wide`,
    formattingValues: {
      narrow: {
        am: `a`,
        pm: `p`,
        midnight: `mi`,
        noon: `n`,
        morning: `in the morning`,
        afternoon: `in the afternoon`,
        evening: `in the evening`,
        night: `at night`,
      },
      abbreviated: {
        am: `AM`,
        pm: `PM`,
        midnight: `midnight`,
        noon: `noon`,
        morning: `in the morning`,
        afternoon: `in the afternoon`,
        evening: `in the evening`,
        night: `at night`,
      },
      wide: {
        am: `a.m.`,
        pm: `p.m.`,
        midnight: `midnight`,
        noon: `noon`,
        morning: `in the morning`,
        afternoon: `in the afternoon`,
        evening: `in the evening`,
        night: `at night`,
      },
    },
    defaultFormattingWidth: `wide`,
  }),
};
function mn(e) {
  return (t, n = {}) => {
    let r = n.width,
      i = (r && e.matchPatterns[r]) || e.matchPatterns[e.defaultMatchWidth],
      a = t.match(i);
    if (!a) return null;
    let o = a[0],
      s = (r && e.parsePatterns[r]) || e.parsePatterns[e.defaultParseWidth],
      c = Array.isArray(s) ? gn(s, (e) => e.test(o)) : hn(s, (e) => e.test(o)),
      l;
    ((l = e.valueCallback ? e.valueCallback(c) : c),
      (l = n.valueCallback ? n.valueCallback(l) : l));
    let u = t.slice(o.length);
    return { value: l, rest: u };
  };
}
function hn(e, t) {
  for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function gn(e, t) {
  for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function _n(e) {
  return (t, n = {}) => {
    let r = t.match(e.matchPattern);
    if (!r) return null;
    let i = r[0],
      a = t.match(e.parsePattern);
    if (!a) return null;
    let o = e.valueCallback ? e.valueCallback(a[0]) : a[0];
    o = n.valueCallback ? n.valueCallback(o) : o;
    let s = t.slice(i.length);
    return { value: o, rest: s };
  };
}
var vn = {
  code: `en-US`,
  formatDistance: sn,
  formatLong: ln,
  formatRelative: dn,
  localize: pn,
  match: {
    ordinalNumber: _n({
      matchPattern: /^(\d+)(th|st|nd|rd)?/i,
      parsePattern: /\d+/i,
      valueCallback: (e) => parseInt(e, 10),
    }),
    era: mn({
      matchPatterns: {
        narrow: /^(b|a)/i,
        abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
        wide: /^(before christ|before common era|anno domini|common era)/i,
      },
      defaultMatchWidth: `wide`,
      parsePatterns: { any: [/^b/i, /^(a|c)/i] },
      defaultParseWidth: `any`,
    }),
    quarter: mn({
      matchPatterns: {
        narrow: /^[1234]/i,
        abbreviated: /^q[1234]/i,
        wide: /^[1234](th|st|nd|rd)? quarter/i,
      },
      defaultMatchWidth: `wide`,
      parsePatterns: { any: [/1/i, /2/i, /3/i, /4/i] },
      defaultParseWidth: `any`,
      valueCallback: (e) => e + 1,
    }),
    month: mn({
      matchPatterns: {
        narrow: /^[jfmasond]/i,
        abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
        wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i,
      },
      defaultMatchWidth: `wide`,
      parsePatterns: {
        narrow: [
          /^j/i,
          /^f/i,
          /^m/i,
          /^a/i,
          /^m/i,
          /^j/i,
          /^j/i,
          /^a/i,
          /^s/i,
          /^o/i,
          /^n/i,
          /^d/i,
        ],
        any: [
          /^ja/i,
          /^f/i,
          /^mar/i,
          /^ap/i,
          /^may/i,
          /^jun/i,
          /^jul/i,
          /^au/i,
          /^s/i,
          /^o/i,
          /^n/i,
          /^d/i,
        ],
      },
      defaultParseWidth: `any`,
    }),
    day: mn({
      matchPatterns: {
        narrow: /^[smtwf]/i,
        short: /^(su|mo|tu|we|th|fr|sa)/i,
        abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
        wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i,
      },
      defaultMatchWidth: `wide`,
      parsePatterns: {
        narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
        any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i],
      },
      defaultParseWidth: `any`,
    }),
    dayPeriod: mn({
      matchPatterns: {
        narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
        any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i,
      },
      defaultMatchWidth: `any`,
      parsePatterns: {
        any: {
          am: /^a/i,
          pm: /^p/i,
          midnight: /^mi/i,
          noon: /^no/i,
          morning: /morning/i,
          afternoon: /afternoon/i,
          evening: /evening/i,
          night: /night/i,
        },
      },
      defaultParseWidth: `any`,
    }),
  },
  options: { weekStartsOn: 0, firstWeekContainsDate: 1 },
};
function yn(e, t) {
  let n = W(e, t?.in);
  return Bt(n, tn(n)) + 1;
}
function bn(e, t) {
  let n = W(e, t?.in),
    r = Ft(n) - +Vt(n);
  return Math.round(r / Et) + 1;
}
function xn(e, t) {
  let n = W(e, t?.in),
    r = n.getFullYear(),
    i = Nt(),
    a =
      t?.firstWeekContainsDate ??
      t?.locale?.options?.firstWeekContainsDate ??
      i.firstWeekContainsDate ??
      i.locale?.options?.firstWeekContainsDate ??
      1,
    o = U(t?.in || e, 0);
  (o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0));
  let s = Pt(o, t),
    c = U(t?.in || e, 0);
  (c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0));
  let l = Pt(c, t);
  return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
function Sn(e, t) {
  let n = Nt(),
    r =
      t?.firstWeekContainsDate ??
      t?.locale?.options?.firstWeekContainsDate ??
      n.firstWeekContainsDate ??
      n.locale?.options?.firstWeekContainsDate ??
      1,
    i = xn(e, t),
    a = U(t?.in || e, 0);
  return (a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), Pt(a, t));
}
function Cn(e, t) {
  let n = W(e, t?.in),
    r = Pt(n, t) - +Sn(n, t);
  return Math.round(r / Et) + 1;
}
function G(e, t) {
  return (e < 0 ? `-` : ``) + Math.abs(e).toString().padStart(t, `0`);
}
var wn = {
    y(e, t) {
      let n = e.getFullYear(),
        r = n > 0 ? n : 1 - n;
      return G(t === `yy` ? r % 100 : r, t.length);
    },
    M(e, t) {
      let n = e.getMonth();
      return t === `M` ? String(n + 1) : G(n + 1, 2);
    },
    d(e, t) {
      return G(e.getDate(), t.length);
    },
    a(e, t) {
      let n = e.getHours() / 12 >= 1 ? `pm` : `am`;
      switch (t) {
        case `a`:
        case `aa`:
          return n.toUpperCase();
        case `aaa`:
          return n;
        case `aaaaa`:
          return n[0];
        default:
          return n === `am` ? `a.m.` : `p.m.`;
      }
    },
    h(e, t) {
      return G(e.getHours() % 12 || 12, t.length);
    },
    H(e, t) {
      return G(e.getHours(), t.length);
    },
    m(e, t) {
      return G(e.getMinutes(), t.length);
    },
    s(e, t) {
      return G(e.getSeconds(), t.length);
    },
    S(e, t) {
      let n = t.length,
        r = e.getMilliseconds();
      return G(Math.trunc(r * 10 ** (n - 3)), t.length);
    },
  },
  Tn = {
    am: `am`,
    pm: `pm`,
    midnight: `midnight`,
    noon: `noon`,
    morning: `morning`,
    afternoon: `afternoon`,
    evening: `evening`,
    night: `night`,
  },
  En = {
    G: function (e, t, n) {
      let r = +(e.getFullYear() > 0);
      switch (t) {
        case `G`:
        case `GG`:
        case `GGG`:
          return n.era(r, { width: `abbreviated` });
        case `GGGGG`:
          return n.era(r, { width: `narrow` });
        default:
          return n.era(r, { width: `wide` });
      }
    },
    y: function (e, t, n) {
      if (t === `yo`) {
        let t = e.getFullYear(),
          r = t > 0 ? t : 1 - t;
        return n.ordinalNumber(r, { unit: `year` });
      }
      return wn.y(e, t);
    },
    Y: function (e, t, n, r) {
      let i = xn(e, r),
        a = i > 0 ? i : 1 - i;
      return t === `YY`
        ? G(a % 100, 2)
        : t === `Yo`
          ? n.ordinalNumber(a, { unit: `year` })
          : G(a, t.length);
    },
    R: function (e, t) {
      return G(It(e), t.length);
    },
    u: function (e, t) {
      return G(e.getFullYear(), t.length);
    },
    Q: function (e, t, n) {
      let r = Math.ceil((e.getMonth() + 1) / 3);
      switch (t) {
        case `Q`:
          return String(r);
        case `QQ`:
          return G(r, 2);
        case `Qo`:
          return n.ordinalNumber(r, { unit: `quarter` });
        case `QQQ`:
          return n.quarter(r, { width: `abbreviated`, context: `formatting` });
        case `QQQQQ`:
          return n.quarter(r, { width: `narrow`, context: `formatting` });
        default:
          return n.quarter(r, { width: `wide`, context: `formatting` });
      }
    },
    q: function (e, t, n) {
      let r = Math.ceil((e.getMonth() + 1) / 3);
      switch (t) {
        case `q`:
          return String(r);
        case `qq`:
          return G(r, 2);
        case `qo`:
          return n.ordinalNumber(r, { unit: `quarter` });
        case `qqq`:
          return n.quarter(r, { width: `abbreviated`, context: `standalone` });
        case `qqqqq`:
          return n.quarter(r, { width: `narrow`, context: `standalone` });
        default:
          return n.quarter(r, { width: `wide`, context: `standalone` });
      }
    },
    M: function (e, t, n) {
      let r = e.getMonth();
      switch (t) {
        case `M`:
        case `MM`:
          return wn.M(e, t);
        case `Mo`:
          return n.ordinalNumber(r + 1, { unit: `month` });
        case `MMM`:
          return n.month(r, { width: `abbreviated`, context: `formatting` });
        case `MMMMM`:
          return n.month(r, { width: `narrow`, context: `formatting` });
        default:
          return n.month(r, { width: `wide`, context: `formatting` });
      }
    },
    L: function (e, t, n) {
      let r = e.getMonth();
      switch (t) {
        case `L`:
          return String(r + 1);
        case `LL`:
          return G(r + 1, 2);
        case `Lo`:
          return n.ordinalNumber(r + 1, { unit: `month` });
        case `LLL`:
          return n.month(r, { width: `abbreviated`, context: `standalone` });
        case `LLLLL`:
          return n.month(r, { width: `narrow`, context: `standalone` });
        default:
          return n.month(r, { width: `wide`, context: `standalone` });
      }
    },
    w: function (e, t, n, r) {
      let i = Cn(e, r);
      return t === `wo` ? n.ordinalNumber(i, { unit: `week` }) : G(i, t.length);
    },
    I: function (e, t, n) {
      let r = bn(e);
      return t === `Io` ? n.ordinalNumber(r, { unit: `week` }) : G(r, t.length);
    },
    d: function (e, t, n) {
      return t === `do` ? n.ordinalNumber(e.getDate(), { unit: `date` }) : wn.d(e, t);
    },
    D: function (e, t, n) {
      let r = yn(e);
      return t === `Do` ? n.ordinalNumber(r, { unit: `dayOfYear` }) : G(r, t.length);
    },
    E: function (e, t, n) {
      let r = e.getDay();
      switch (t) {
        case `E`:
        case `EE`:
        case `EEE`:
          return n.day(r, { width: `abbreviated`, context: `formatting` });
        case `EEEEE`:
          return n.day(r, { width: `narrow`, context: `formatting` });
        case `EEEEEE`:
          return n.day(r, { width: `short`, context: `formatting` });
        default:
          return n.day(r, { width: `wide`, context: `formatting` });
      }
    },
    e: function (e, t, n, r) {
      let i = e.getDay(),
        a = (i - r.weekStartsOn + 8) % 7 || 7;
      switch (t) {
        case `e`:
          return String(a);
        case `ee`:
          return G(a, 2);
        case `eo`:
          return n.ordinalNumber(a, { unit: `day` });
        case `eee`:
          return n.day(i, { width: `abbreviated`, context: `formatting` });
        case `eeeee`:
          return n.day(i, { width: `narrow`, context: `formatting` });
        case `eeeeee`:
          return n.day(i, { width: `short`, context: `formatting` });
        default:
          return n.day(i, { width: `wide`, context: `formatting` });
      }
    },
    c: function (e, t, n, r) {
      let i = e.getDay(),
        a = (i - r.weekStartsOn + 8) % 7 || 7;
      switch (t) {
        case `c`:
          return String(a);
        case `cc`:
          return G(a, t.length);
        case `co`:
          return n.ordinalNumber(a, { unit: `day` });
        case `ccc`:
          return n.day(i, { width: `abbreviated`, context: `standalone` });
        case `ccccc`:
          return n.day(i, { width: `narrow`, context: `standalone` });
        case `cccccc`:
          return n.day(i, { width: `short`, context: `standalone` });
        default:
          return n.day(i, { width: `wide`, context: `standalone` });
      }
    },
    i: function (e, t, n) {
      let r = e.getDay(),
        i = r === 0 ? 7 : r;
      switch (t) {
        case `i`:
          return String(i);
        case `ii`:
          return G(i, t.length);
        case `io`:
          return n.ordinalNumber(i, { unit: `day` });
        case `iii`:
          return n.day(r, { width: `abbreviated`, context: `formatting` });
        case `iiiii`:
          return n.day(r, { width: `narrow`, context: `formatting` });
        case `iiiiii`:
          return n.day(r, { width: `short`, context: `formatting` });
        default:
          return n.day(r, { width: `wide`, context: `formatting` });
      }
    },
    a: function (e, t, n) {
      let r = e.getHours() / 12 >= 1 ? `pm` : `am`;
      switch (t) {
        case `a`:
        case `aa`:
          return n.dayPeriod(r, { width: `abbreviated`, context: `formatting` });
        case `aaa`:
          return n.dayPeriod(r, { width: `abbreviated`, context: `formatting` }).toLowerCase();
        case `aaaaa`:
          return n.dayPeriod(r, { width: `narrow`, context: `formatting` });
        default:
          return n.dayPeriod(r, { width: `wide`, context: `formatting` });
      }
    },
    b: function (e, t, n) {
      let r = e.getHours(),
        i;
      switch (((i = r === 12 ? Tn.noon : r === 0 ? Tn.midnight : r / 12 >= 1 ? `pm` : `am`), t)) {
        case `b`:
        case `bb`:
          return n.dayPeriod(i, { width: `abbreviated`, context: `formatting` });
        case `bbb`:
          return n.dayPeriod(i, { width: `abbreviated`, context: `formatting` }).toLowerCase();
        case `bbbbb`:
          return n.dayPeriod(i, { width: `narrow`, context: `formatting` });
        default:
          return n.dayPeriod(i, { width: `wide`, context: `formatting` });
      }
    },
    B: function (e, t, n) {
      let r = e.getHours(),
        i;
      switch (
        ((i = r >= 17 ? Tn.evening : r >= 12 ? Tn.afternoon : r >= 4 ? Tn.morning : Tn.night), t)
      ) {
        case `B`:
        case `BB`:
        case `BBB`:
          return n.dayPeriod(i, { width: `abbreviated`, context: `formatting` });
        case `BBBBB`:
          return n.dayPeriod(i, { width: `narrow`, context: `formatting` });
        default:
          return n.dayPeriod(i, { width: `wide`, context: `formatting` });
      }
    },
    h: function (e, t, n) {
      if (t === `ho`) {
        let t = e.getHours() % 12;
        return (t === 0 && (t = 12), n.ordinalNumber(t, { unit: `hour` }));
      }
      return wn.h(e, t);
    },
    H: function (e, t, n) {
      return t === `Ho` ? n.ordinalNumber(e.getHours(), { unit: `hour` }) : wn.H(e, t);
    },
    K: function (e, t, n) {
      let r = e.getHours() % 12;
      return t === `Ko` ? n.ordinalNumber(r, { unit: `hour` }) : G(r, t.length);
    },
    k: function (e, t, n) {
      let r = e.getHours();
      return (
        r === 0 && (r = 24),
        t === `ko` ? n.ordinalNumber(r, { unit: `hour` }) : G(r, t.length)
      );
    },
    m: function (e, t, n) {
      return t === `mo` ? n.ordinalNumber(e.getMinutes(), { unit: `minute` }) : wn.m(e, t);
    },
    s: function (e, t, n) {
      return t === `so` ? n.ordinalNumber(e.getSeconds(), { unit: `second` }) : wn.s(e, t);
    },
    S: function (e, t) {
      return wn.S(e, t);
    },
    X: function (e, t, n) {
      let r = e.getTimezoneOffset();
      if (r === 0) return `Z`;
      switch (t) {
        case `X`:
          return On(r);
        case `XXXX`:
        case `XX`:
          return kn(r);
        default:
          return kn(r, `:`);
      }
    },
    x: function (e, t, n) {
      let r = e.getTimezoneOffset();
      switch (t) {
        case `x`:
          return On(r);
        case `xxxx`:
        case `xx`:
          return kn(r);
        default:
          return kn(r, `:`);
      }
    },
    O: function (e, t, n) {
      let r = e.getTimezoneOffset();
      switch (t) {
        case `O`:
        case `OO`:
        case `OOO`:
          return `GMT` + Dn(r, `:`);
        default:
          return `GMT` + kn(r, `:`);
      }
    },
    z: function (e, t, n) {
      let r = e.getTimezoneOffset();
      switch (t) {
        case `z`:
        case `zz`:
        case `zzz`:
          return `GMT` + Dn(r, `:`);
        default:
          return `GMT` + kn(r, `:`);
      }
    },
    t: function (e, t, n) {
      return G(Math.trunc(e / 1e3), t.length);
    },
    T: function (e, t, n) {
      return G(+e, t.length);
    },
  };
function Dn(e, t = ``) {
  let n = e > 0 ? `-` : `+`,
    r = Math.abs(e),
    i = Math.trunc(r / 60),
    a = r % 60;
  return a === 0 ? n + String(i) : n + String(i) + t + G(a, 2);
}
function On(e, t) {
  return e % 60 == 0 ? (e > 0 ? `-` : `+`) + G(Math.abs(e) / 60, 2) : kn(e, t);
}
function kn(e, t = ``) {
  let n = e > 0 ? `-` : `+`,
    r = Math.abs(e),
    i = G(Math.trunc(r / 60), 2),
    a = G(r % 60, 2);
  return n + i + t + a;
}
var An = (e, t) => {
    switch (e) {
      case `P`:
        return t.date({ width: `short` });
      case `PP`:
        return t.date({ width: `medium` });
      case `PPP`:
        return t.date({ width: `long` });
      default:
        return t.date({ width: `full` });
    }
  },
  jn = (e, t) => {
    switch (e) {
      case `p`:
        return t.time({ width: `short` });
      case `pp`:
        return t.time({ width: `medium` });
      case `ppp`:
        return t.time({ width: `long` });
      default:
        return t.time({ width: `full` });
    }
  },
  Mn = {
    p: jn,
    P: (e, t) => {
      let n = e.match(/(P+)(p+)?/) || [],
        r = n[1],
        i = n[2];
      if (!i) return An(e, t);
      let a;
      switch (r) {
        case `P`:
          a = t.dateTime({ width: `short` });
          break;
        case `PP`:
          a = t.dateTime({ width: `medium` });
          break;
        case `PPP`:
          a = t.dateTime({ width: `long` });
          break;
        default:
          a = t.dateTime({ width: `full` });
          break;
      }
      return a.replace(`{{date}}`, An(r, t)).replace(`{{time}}`, jn(i, t));
    },
  },
  Nn = /^D+$/,
  Pn = /^Y+$/,
  Fn = [`D`, `DD`, `YY`, `YYYY`];
function In(e) {
  return Nn.test(e);
}
function Ln(e) {
  return Pn.test(e);
}
function Rn(e, t, n) {
  let r = zn(e, t, n);
  if ((console.warn(r), Fn.includes(e))) throw RangeError(r);
}
function zn(e, t, n) {
  let r = e[0] === `Y` ? `years` : `days of the month`;
  return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
var Bn = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
  Vn = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
  Hn = /^'([^]*?)'?$/,
  Un = /''/g,
  Wn = /[a-zA-Z]/;
function Gn(e, t, n) {
  let r = Nt(),
    i = n?.locale ?? r.locale ?? vn,
    a =
      n?.firstWeekContainsDate ??
      n?.locale?.options?.firstWeekContainsDate ??
      r.firstWeekContainsDate ??
      r.locale?.options?.firstWeekContainsDate ??
      1,
    o =
      n?.weekStartsOn ??
      n?.locale?.options?.weekStartsOn ??
      r.weekStartsOn ??
      r.locale?.options?.weekStartsOn ??
      0,
    s = W(e, n?.in);
  if (!Jt(s)) throw RangeError(`Invalid time value`);
  let c = t
    .match(Vn)
    .map((e) => {
      let t = e[0];
      if (t === `p` || t === `P`) {
        let n = Mn[t];
        return n(e, i.formatLong);
      }
      return e;
    })
    .join(``)
    .match(Bn)
    .map((e) => {
      if (e === `''`) return { isToken: !1, value: `'` };
      let t = e[0];
      if (t === `'`) return { isToken: !1, value: Kn(e) };
      if (En[t]) return { isToken: !0, value: e };
      if (t.match(Wn))
        throw RangeError(
          "Format string contains an unescaped latin alphabet character `" + t + "`",
        );
      return { isToken: !1, value: e };
    });
  i.localize.preprocessor && (c = i.localize.preprocessor(s, c));
  let l = { firstWeekContainsDate: a, weekStartsOn: o, locale: i };
  return c
    .map((r) => {
      if (!r.isToken) return r.value;
      let a = r.value;
      ((!n?.useAdditionalWeekYearTokens && Ln(a)) || (!n?.useAdditionalDayOfYearTokens && In(a))) &&
        Rn(a, t, String(e));
      let o = En[a[0]];
      return o(s, a, i.localize, l);
    })
    .join(``);
}
function Kn(e) {
  let t = e.match(Hn);
  return t ? t[1].replace(Un, `'`) : e;
}
function qn(e, t) {
  let n = W(e, t?.in),
    r = n.getFullYear(),
    i = n.getMonth(),
    a = U(n, 0);
  return (a.setFullYear(r, i + 1, 0), a.setHours(0, 0, 0, 0), a.getDate());
}
function Jn(e, t) {
  return W(e, t?.in).getMonth();
}
function Yn(e, t) {
  return W(e, t?.in).getFullYear();
}
function Xn(e, t) {
  return +W(e) > +W(t);
}
function Zn(e, t) {
  return +W(e) < +W(t);
}
function Qn(e, t, n) {
  let [r, i] = Rt(n?.in, e, t);
  return r.getFullYear() === i.getFullYear() && r.getMonth() === i.getMonth();
}
function $n(e, t, n) {
  let [r, i] = Rt(n?.in, e, t);
  return r.getFullYear() === i.getFullYear();
}
function er(e, t, n) {
  let r = W(e, n?.in),
    i = r.getFullYear(),
    a = r.getDate(),
    o = U(n?.in || e, 0);
  (o.setFullYear(i, t, 15), o.setHours(0, 0, 0, 0));
  let s = qn(o);
  return (r.setMonth(t, Math.min(a, s)), r);
}
function tr(e, t, n) {
  let r = W(e, n?.in);
  return isNaN(+r) ? U(n?.in || e, NaN) : (r.setFullYear(t), r);
}
var nr = 5,
  rr = 4;
function ir(e, t) {
  let n = t.startOfMonth(e),
    r = n.getDay() > 0 ? n.getDay() : 7,
    i = t.addDays(e, -r + 1),
    a = t.addDays(i, nr * 7 - 1);
  return t.getMonth(e) === t.getMonth(a) ? nr : rr;
}
function ar(e, t) {
  let n = t.startOfMonth(e),
    r = n.getDay();
  return r === 1 ? n : r === 0 ? t.addDays(n, -6) : t.addDays(n, -1 * (r - 1));
}
function or(e, t) {
  let n = ar(e, t),
    r = ir(e, t);
  return t.addDays(n, r * 7 - 1);
}
var sr = {
    ...vn,
    labels: {
      labelDayButton: (e, t, n, r) => {
        let i;
        i =
          r && typeof r.format == `function`
            ? r.format.bind(r)
            : (e, t) => Gn(e, t, { locale: vn, ...n });
        let a = i(e, `PPPP`);
        return (t.today && (a = `Today, ${a}`), t.selected && (a = `${a}, selected`), a);
      },
      labelMonthDropdown: `Choose the Month`,
      labelNext: `Go to the Next Month`,
      labelPrevious: `Go to the Previous Month`,
      labelWeekNumber: (e) => `Week ${e}`,
      labelYearDropdown: `Choose the Year`,
      labelGrid: (e, t, n) => {
        let r;
        return (
          (r =
            n && typeof n.format == `function`
              ? n.format.bind(n)
              : (e, n) => Gn(e, n, { locale: vn, ...t })),
          r(e, `LLLL yyyy`)
        );
      },
      labelGridcell: (e, t, n, r) => {
        let i;
        i =
          r && typeof r.format == `function`
            ? r.format.bind(r)
            : (e, t) => Gn(e, t, { locale: vn, ...n });
        let a = i(e, `PPPP`);
        return (t?.today && (a = `Today, ${a}`), a);
      },
      labelNav: `Navigation bar`,
      labelWeekNumberHeader: `Week Number`,
      labelWeekday: (e, t, n) => {
        let r;
        return (
          (r =
            n && typeof n.format == `function`
              ? n.format.bind(n)
              : (e, n) => Gn(e, n, { locale: vn, ...t })),
          r(e, `cccc`)
        );
      },
    },
  },
  K = class e {
    constructor(e, t) {
      ((this.Date = Date),
        (this.today = () =>
          this.overrides?.today
            ? this.overrides.today()
            : this.options.timeZone
              ? H.tz(this.options.timeZone)
              : new this.Date()),
        (this.newDate = (e, t, n) =>
          this.overrides?.newDate
            ? this.overrides.newDate(e, t, n)
            : this.options.timeZone
              ? new H(e, t, n, this.options.timeZone)
              : new Date(e, t, n)),
        (this.addDays = (e, t) =>
          this.overrides?.addDays ? this.overrides.addDays(e, t) : At(e, t)),
        (this.addMonths = (e, t) =>
          this.overrides?.addMonths ? this.overrides.addMonths(e, t) : jt(e, t)),
        (this.addWeeks = (e, t) =>
          this.overrides?.addWeeks ? this.overrides.addWeeks(e, t) : Ht(e, t)),
        (this.addYears = (e, t) =>
          this.overrides?.addYears ? this.overrides.addYears(e, t) : Ut(e, t)),
        (this.differenceInCalendarDays = (e, t) =>
          this.overrides?.differenceInCalendarDays
            ? this.overrides.differenceInCalendarDays(e, t)
            : Bt(e, t)),
        (this.differenceInCalendarMonths = (e, t) =>
          this.overrides?.differenceInCalendarMonths
            ? this.overrides.differenceInCalendarMonths(e, t)
            : Yt(e, t)),
        (this.eachMonthOfInterval = (e) =>
          this.overrides?.eachMonthOfInterval ? this.overrides.eachMonthOfInterval(e) : Qt(e)),
        (this.eachYearOfInterval = (e) => {
          let t = this.overrides?.eachYearOfInterval ? this.overrides.eachYearOfInterval(e) : nn(e),
            n = new Set(t.map((e) => this.getYear(e)));
          if (n.size === t.length) return t;
          let r = [];
          return (
            n.forEach((e) => {
              r.push(new Date(e, 0, 1));
            }),
            r
          );
        }),
        (this.endOfBroadcastWeek = (e) =>
          this.overrides?.endOfBroadcastWeek ? this.overrides.endOfBroadcastWeek(e) : or(e, this)),
        (this.endOfISOWeek = (e) =>
          this.overrides?.endOfISOWeek ? this.overrides.endOfISOWeek(e) : an(e)),
        (this.endOfMonth = (e) =>
          this.overrides?.endOfMonth ? this.overrides.endOfMonth(e) : Xt(e)),
        (this.endOfWeek = (e, t) =>
          this.overrides?.endOfWeek ? this.overrides.endOfWeek(e, t) : rn(e, this.options)),
        (this.endOfYear = (e) => (this.overrides?.endOfYear ? this.overrides.endOfYear(e) : en(e))),
        (this.format = (e, t, n) => {
          let r = this.overrides?.format
            ? this.overrides.format(e, t, this.options)
            : Gn(e, t, this.options);
          return this.options.numerals && this.options.numerals !== `latn`
            ? this.replaceDigits(r)
            : r;
        }),
        (this.getISOWeek = (e) =>
          this.overrides?.getISOWeek ? this.overrides.getISOWeek(e) : bn(e)),
        (this.getMonth = (e, t) =>
          this.overrides?.getMonth
            ? this.overrides.getMonth(e, this.options)
            : Jn(e, this.options)),
        (this.getYear = (e, t) =>
          this.overrides?.getYear ? this.overrides.getYear(e, this.options) : Yn(e, this.options)),
        (this.getWeek = (e, t) =>
          this.overrides?.getWeek ? this.overrides.getWeek(e, this.options) : Cn(e, this.options)),
        (this.isAfter = (e, t) =>
          this.overrides?.isAfter ? this.overrides.isAfter(e, t) : Xn(e, t)),
        (this.isBefore = (e, t) =>
          this.overrides?.isBefore ? this.overrides.isBefore(e, t) : Zn(e, t)),
        (this.isDate = (e) => (this.overrides?.isDate ? this.overrides.isDate(e) : qt(e))),
        (this.isSameDay = (e, t) =>
          this.overrides?.isSameDay ? this.overrides.isSameDay(e, t) : Kt(e, t)),
        (this.isSameMonth = (e, t) =>
          this.overrides?.isSameMonth ? this.overrides.isSameMonth(e, t) : Qn(e, t)),
        (this.isSameYear = (e, t) =>
          this.overrides?.isSameYear ? this.overrides.isSameYear(e, t) : $n(e, t)),
        (this.max = (e) => (this.overrides?.max ? this.overrides.max(e) : Wt(e))),
        (this.min = (e) => (this.overrides?.min ? this.overrides.min(e) : Gt(e))),
        (this.setMonth = (e, t) =>
          this.overrides?.setMonth ? this.overrides.setMonth(e, t) : er(e, t)),
        (this.setYear = (e, t) =>
          this.overrides?.setYear ? this.overrides.setYear(e, t) : tr(e, t)),
        (this.startOfBroadcastWeek = (e, t) =>
          this.overrides?.startOfBroadcastWeek
            ? this.overrides.startOfBroadcastWeek(e, this)
            : ar(e, this)),
        (this.startOfDay = (e) =>
          this.overrides?.startOfDay ? this.overrides.startOfDay(e) : zt(e)),
        (this.startOfISOWeek = (e) =>
          this.overrides?.startOfISOWeek ? this.overrides.startOfISOWeek(e) : Ft(e)),
        (this.startOfMonth = (e) =>
          this.overrides?.startOfMonth ? this.overrides.startOfMonth(e) : $t(e)),
        (this.startOfWeek = (e, t) =>
          this.overrides?.startOfWeek
            ? this.overrides.startOfWeek(e, this.options)
            : Pt(e, this.options)),
        (this.startOfYear = (e) =>
          this.overrides?.startOfYear ? this.overrides.startOfYear(e) : tn(e)),
        (this.options = { locale: sr, ...e }),
        (this.overrides = t));
    }
    getDigitMap() {
      let { numerals: e = `latn` } = this.options,
        t = new Intl.NumberFormat(`en-US`, { numberingSystem: e }),
        n = {};
      for (let e = 0; e < 10; e++) n[e.toString()] = t.format(e);
      return n;
    }
    replaceDigits(e) {
      let t = this.getDigitMap();
      return e.replace(/\d/g, (e) => t[e] || e);
    }
    formatNumber(e) {
      return this.replaceDigits(e.toString());
    }
    getMonthYearOrder() {
      let t = this.options.locale?.code;
      return t && e.yearFirstLocales.has(t) ? `year-first` : `month-first`;
    }
    formatMonthYear(t) {
      let { locale: n, timeZone: r, numerals: i } = this.options,
        a = n?.code;
      if (a && e.yearFirstLocales.has(a))
        try {
          return new Intl.DateTimeFormat(a, {
            month: `long`,
            year: `numeric`,
            timeZone: r,
            numberingSystem: i,
          }).format(t);
        } catch {}
      let o = this.getMonthYearOrder() === `year-first` ? `y LLLL` : `LLLL y`;
      return this.format(t, o);
    }
  };
K.yearFirstLocales = new Set([
  `eu`,
  `hu`,
  `ja`,
  `ja-Hira`,
  `ja-JP`,
  `ko`,
  `ko-KR`,
  `lt`,
  `lt-LT`,
  `lv`,
  `lv-LV`,
  `mn`,
  `mn-MN`,
  `zh`,
  `zh-CN`,
  `zh-HK`,
  `zh-TW`,
]);
var q = new K(),
  cr = class {
    constructor(e, t, n = q) {
      ((this.date = e),
        (this.displayMonth = t),
        (this.outside = !!(t && !n.isSameMonth(e, t))),
        (this.dateLib = n),
        (this.isoDate = n.format(e, `yyyy-MM-dd`)),
        (this.displayMonthId = n.format(t, `yyyy-MM`)),
        (this.dateMonthId = n.format(e, `yyyy-MM`)));
    }
    isEqualTo(e) {
      return (
        this.dateLib.isSameDay(e.date, this.date) &&
        this.dateLib.isSameMonth(e.displayMonth, this.displayMonth)
      );
    }
  },
  lr = class {
    constructor(e, t) {
      ((this.date = e), (this.weeks = t));
    }
  },
  ur = class {
    constructor(e, t) {
      ((this.days = t), (this.weekNumber = e));
    }
  };
function dr(e) {
  return B.createElement(`button`, { ...e });
}
function fr(e) {
  return B.createElement(`span`, { ...e });
}
function pr(e) {
  let { size: t = 24, orientation: n = `left`, className: r } = e;
  return B.createElement(
    `svg`,
    { className: r, width: t, height: t, viewBox: `0 0 24 24` },
    n === `up` &&
      B.createElement(`polygon`, { points: `6.77 17 12.5 11.43 18.24 17 20 15.28 12.5 8 5 15.28` }),
    n === `down` &&
      B.createElement(`polygon`, { points: `6.77 8 12.5 13.57 18.24 8 20 9.72 12.5 17 5 9.72` }),
    n === `left` &&
      B.createElement(`polygon`, {
        points: `16 18.112 9.81111111 12 16 5.87733333 14.0888889 4 6 12 14.0888889 20`,
      }),
    n === `right` &&
      B.createElement(`polygon`, {
        points: `8 18.112 14.18888889 12 8 5.87733333 9.91111111 4 18 12 9.91111111 20`,
      }),
  );
}
function mr(e) {
  let { day: t, modifiers: n, ...r } = e;
  return B.createElement(`td`, { ...r });
}
function hr(e) {
  let { day: t, modifiers: n, ...r } = e,
    i = B.useRef(null);
  return (
    B.useEffect(() => {
      n.focused && i.current?.focus();
    }, [n.focused]),
    B.createElement(`button`, { ref: i, ...r })
  );
}
var J;
(function (e) {
  ((e.Root = `root`),
    (e.Chevron = `chevron`),
    (e.Day = `day`),
    (e.DayButton = `day_button`),
    (e.CaptionLabel = `caption_label`),
    (e.Dropdowns = `dropdowns`),
    (e.Dropdown = `dropdown`),
    (e.DropdownRoot = `dropdown_root`),
    (e.Footer = `footer`),
    (e.MonthGrid = `month_grid`),
    (e.MonthCaption = `month_caption`),
    (e.MonthsDropdown = `months_dropdown`),
    (e.Month = `month`),
    (e.Months = `months`),
    (e.Nav = `nav`),
    (e.NextMonthButton = `button_next`),
    (e.PreviousMonthButton = `button_previous`),
    (e.Week = `week`),
    (e.Weeks = `weeks`),
    (e.Weekday = `weekday`),
    (e.Weekdays = `weekdays`),
    (e.WeekNumber = `week_number`),
    (e.WeekNumberHeader = `week_number_header`),
    (e.YearsDropdown = `years_dropdown`));
})((J ||= {}));
var Y;
(function (e) {
  ((e.disabled = `disabled`),
    (e.hidden = `hidden`),
    (e.outside = `outside`),
    (e.focused = `focused`),
    (e.today = `today`));
})((Y ||= {}));
var gr;
(function (e) {
  ((e.range_end = `range_end`),
    (e.range_middle = `range_middle`),
    (e.range_start = `range_start`),
    (e.selected = `selected`));
})((gr ||= {}));
var X;
(function (e) {
  ((e.weeks_before_enter = `weeks_before_enter`),
    (e.weeks_before_exit = `weeks_before_exit`),
    (e.weeks_after_enter = `weeks_after_enter`),
    (e.weeks_after_exit = `weeks_after_exit`),
    (e.caption_after_enter = `caption_after_enter`),
    (e.caption_after_exit = `caption_after_exit`),
    (e.caption_before_enter = `caption_before_enter`),
    (e.caption_before_exit = `caption_before_exit`));
})((X ||= {}));
function _r(e) {
  let { options: t, className: n, components: r, classNames: i, ...a } = e,
    o = [i[J.Dropdown], n].join(` `),
    s = t?.find(({ value: e }) => e === a.value);
  return B.createElement(
    `span`,
    { "data-disabled": a.disabled, className: i[J.DropdownRoot] },
    B.createElement(
      r.Select,
      { className: o, ...a },
      t?.map(({ value: e, label: t, disabled: n }) =>
        B.createElement(r.Option, { key: e, value: e, disabled: n }, t),
      ),
    ),
    B.createElement(
      `span`,
      { className: i[J.CaptionLabel], "aria-hidden": !0 },
      s?.label,
      B.createElement(r.Chevron, { orientation: `down`, size: 18, className: i[J.Chevron] }),
    ),
  );
}
function vr(e) {
  return B.createElement(`div`, { ...e });
}
function yr(e) {
  return B.createElement(`div`, { ...e });
}
function br(e) {
  let { calendarMonth: t, displayIndex: n, ...r } = e;
  return B.createElement(`div`, { ...r }, e.children);
}
function xr(e) {
  let { calendarMonth: t, displayIndex: n, ...r } = e;
  return B.createElement(`div`, { ...r });
}
function Sr(e) {
  return B.createElement(`table`, { ...e });
}
function Cr(e) {
  return B.createElement(`div`, { ...e });
}
var wr = (0, B.createContext)(void 0);
function Tr() {
  let e = (0, B.useContext)(wr);
  if (e === void 0) throw Error(`useDayPicker() must be used within a custom component.`);
  return e;
}
function Er(e) {
  let { components: t } = Tr();
  return B.createElement(t.Dropdown, { ...e });
}
function Dr(e) {
  let { onPreviousClick: t, onNextClick: n, previousMonth: r, nextMonth: i, ...a } = e,
    {
      components: o,
      classNames: s,
      labels: { labelPrevious: c, labelNext: l },
    } = Tr(),
    u = (0, B.useCallback)(
      (e) => {
        i && n?.(e);
      },
      [i, n],
    ),
    d = (0, B.useCallback)(
      (e) => {
        r && t?.(e);
      },
      [r, t],
    );
  return B.createElement(
    `nav`,
    { ...a },
    B.createElement(
      o.PreviousMonthButton,
      {
        type: `button`,
        className: s[J.PreviousMonthButton],
        tabIndex: r ? void 0 : -1,
        "aria-disabled": r ? void 0 : !0,
        "aria-label": c(r),
        onClick: d,
      },
      B.createElement(o.Chevron, {
        disabled: r ? void 0 : !0,
        className: s[J.Chevron],
        orientation: `left`,
      }),
    ),
    B.createElement(
      o.NextMonthButton,
      {
        type: `button`,
        className: s[J.NextMonthButton],
        tabIndex: i ? void 0 : -1,
        "aria-disabled": i ? void 0 : !0,
        "aria-label": l(i),
        onClick: u,
      },
      B.createElement(o.Chevron, {
        disabled: i ? void 0 : !0,
        orientation: `right`,
        className: s[J.Chevron],
      }),
    ),
  );
}
function Or(e) {
  let { components: t } = Tr();
  return B.createElement(t.Button, { ...e });
}
function kr(e) {
  return B.createElement(`option`, { ...e });
}
function Ar(e) {
  let { components: t } = Tr();
  return B.createElement(t.Button, { ...e });
}
function jr(e) {
  let { rootRef: t, ...n } = e;
  return B.createElement(`div`, { ...n, ref: t });
}
function Mr(e) {
  return B.createElement(`select`, { ...e });
}
function Nr(e) {
  let { week: t, ...n } = e;
  return B.createElement(`tr`, { ...n });
}
function Pr(e) {
  return B.createElement(`th`, { ...e });
}
function Fr(e) {
  return B.createElement(`thead`, { "aria-hidden": !0 }, B.createElement(`tr`, { ...e }));
}
function Ir(e) {
  let { week: t, ...n } = e;
  return B.createElement(`th`, { ...n });
}
function Lr(e) {
  return B.createElement(`th`, { ...e });
}
function Rr(e) {
  return B.createElement(`tbody`, { ...e });
}
function zr(e) {
  let { components: t } = Tr();
  return B.createElement(t.Dropdown, { ...e });
}
var Br = t({
  Button: () => dr,
  CaptionLabel: () => fr,
  Chevron: () => pr,
  Day: () => mr,
  DayButton: () => hr,
  Dropdown: () => _r,
  DropdownNav: () => vr,
  Footer: () => yr,
  Month: () => br,
  MonthCaption: () => xr,
  MonthGrid: () => Sr,
  Months: () => Cr,
  MonthsDropdown: () => Er,
  Nav: () => Dr,
  NextMonthButton: () => Or,
  Option: () => kr,
  PreviousMonthButton: () => Ar,
  Root: () => jr,
  Select: () => Mr,
  Week: () => Nr,
  WeekNumber: () => Ir,
  WeekNumberHeader: () => Lr,
  Weekday: () => Pr,
  Weekdays: () => Fr,
  Weeks: () => Rr,
  YearsDropdown: () => zr,
});
function Vr(e, t, n = !1, r = q) {
  let { from: i, to: a } = e,
    { differenceInCalendarDays: o, isSameDay: s } = r;
  return i && a
    ? (o(a, i) < 0 && ([i, a] = [a, i]), o(t, i) >= +!!n && o(a, t) >= +!!n)
    : !n && a
      ? s(a, t)
      : !n && i
        ? s(i, t)
        : !1;
}
function Hr(e) {
  return !!(e && typeof e == `object` && `before` in e && `after` in e);
}
function Ur(e) {
  return !!(e && typeof e == `object` && `from` in e);
}
function Wr(e) {
  return !!(e && typeof e == `object` && `after` in e);
}
function Gr(e) {
  return !!(e && typeof e == `object` && `before` in e);
}
function Kr(e) {
  return !!(e && typeof e == `object` && `dayOfWeek` in e);
}
function qr(e, t) {
  return Array.isArray(e) && e.every(t.isDate);
}
function Jr(e, t, n = q) {
  let r = Array.isArray(t) ? t : [t],
    { isSameDay: i, differenceInCalendarDays: a, isAfter: o } = n;
  return r.some((t) => {
    if (typeof t == `boolean`) return t;
    if (n.isDate(t)) return i(e, t);
    if (qr(t, n)) return t.some((t) => i(e, t));
    if (Ur(t)) return Vr(t, e, !1, n);
    if (Kr(t))
      return Array.isArray(t.dayOfWeek)
        ? t.dayOfWeek.includes(e.getDay())
        : t.dayOfWeek === e.getDay();
    if (Hr(t)) {
      let n = a(t.before, e),
        r = a(t.after, e),
        i = n > 0,
        s = r < 0;
      return o(t.before, t.after) ? s && i : i || s;
    }
    return Wr(t)
      ? a(e, t.after) > 0
      : Gr(t)
        ? a(t.before, e) > 0
        : typeof t == `function`
          ? t(e)
          : !1;
  });
}
function Yr(e, t, n, r, i) {
  let {
      disabled: a,
      hidden: o,
      modifiers: s,
      showOutsideDays: c,
      broadcastCalendar: l,
      today: u = i.today(),
    } = t,
    { isSameDay: d, isSameMonth: f, startOfMonth: p, isBefore: m, endOfMonth: h, isAfter: g } = i,
    _ = n && p(n),
    v = r && h(r),
    y = { [Y.focused]: [], [Y.outside]: [], [Y.disabled]: [], [Y.hidden]: [], [Y.today]: [] },
    b = {};
  for (let t of e) {
    let { date: e, displayMonth: n } = t,
      r = !!(n && !f(e, n)),
      p = !!(_ && m(e, _)),
      h = !!(v && g(e, v)),
      x = !!(a && Jr(e, a, i)),
      S = !!(o && Jr(e, o, i)) || p || h || (!l && !c && r) || (l && c === !1 && r),
      C = d(e, u);
    (r && y.outside.push(t),
      x && y.disabled.push(t),
      S && y.hidden.push(t),
      C && y.today.push(t),
      s &&
        Object.keys(s).forEach((n) => {
          let r = s?.[n];
          r && Jr(e, r, i) && (b[n] ? b[n].push(t) : (b[n] = [t]));
        }));
  }
  return (e) => {
    let t = { [Y.focused]: !1, [Y.disabled]: !1, [Y.hidden]: !1, [Y.outside]: !1, [Y.today]: !1 },
      n = {};
    for (let n in y) t[n] = y[n].some((t) => t === e);
    for (let t in b) n[t] = b[t].some((t) => t === e);
    return { ...t, ...n };
  };
}
function Xr(e, t, n = {}) {
  return Object.entries(e)
    .filter(([, e]) => e === !0)
    .reduce(
      (e, [r]) => (
        n[r] ? e.push(n[r]) : t[Y[r]] ? e.push(t[Y[r]]) : t[gr[r]] && e.push(t[gr[r]]),
        e
      ),
      [t[J.Day]],
    );
}
function Zr(e) {
  return { ...Br, ...e };
}
function Qr(e) {
  let t = {
    "data-mode": e.mode ?? void 0,
    "data-required": `required` in e ? e.required : void 0,
    "data-multiple-months": (e.numberOfMonths && e.numberOfMonths > 1) || void 0,
    "data-week-numbers": e.showWeekNumber || void 0,
    "data-broadcast-calendar": e.broadcastCalendar || void 0,
    "data-nav-layout": e.navLayout || void 0,
  };
  return (
    Object.entries(e).forEach(([e, n]) => {
      e.startsWith(`data-`) && (t[e] = n);
    }),
    t
  );
}
function $r() {
  let e = {};
  for (let t in J) e[J[t]] = `rdp-${J[t]}`;
  for (let t in Y) e[Y[t]] = `rdp-${Y[t]}`;
  for (let t in gr) e[gr[t]] = `rdp-${gr[t]}`;
  for (let t in X) e[X[t]] = `rdp-${X[t]}`;
  return e;
}
function ei(e, t, n) {
  return (n ?? new K(t)).formatMonthYear(e);
}
var ti = ei;
function ni(e, t, n) {
  return (n ?? new K(t)).format(e, `d`);
}
function ri(e, t = q) {
  return t.format(e, `LLLL`);
}
function ii(e, t, n) {
  return (n ?? new K(t)).format(e, `cccccc`);
}
function ai(e, t = q) {
  return e < 10
    ? t.formatNumber(`0${e.toLocaleString()}`)
    : t.formatNumber(`${e.toLocaleString()}`);
}
function oi() {
  return ``;
}
function si(e, t = q) {
  return t.format(e, `yyyy`);
}
var ci = si,
  li = t({
    formatCaption: () => ei,
    formatDay: () => ni,
    formatMonthCaption: () => ti,
    formatMonthDropdown: () => ri,
    formatWeekNumber: () => ai,
    formatWeekNumberHeader: () => oi,
    formatWeekdayName: () => ii,
    formatYearCaption: () => ci,
    formatYearDropdown: () => si,
  });
function ui(e) {
  return (
    e?.formatMonthCaption && !e.formatCaption && (e.formatCaption = e.formatMonthCaption),
    e?.formatYearCaption && !e.formatYearDropdown && (e.formatYearDropdown = e.formatYearCaption),
    { ...li, ...e }
  );
}
function di(e, t, n, r) {
  let i = (r ?? new K(n)).format(e, `PPPP`);
  return (t.today && (i = `Today, ${i}`), t.selected && (i = `${i}, selected`), i);
}
var fi = di;
function pi(e, t, n) {
  return (n ?? new K(t)).formatMonthYear(e);
}
var mi = pi;
function hi(e, t, n, r) {
  let i = (r ?? new K(n)).format(e, `PPPP`);
  return (t?.today && (i = `Today, ${i}`), i);
}
function gi(e) {
  return `Choose the Month`;
}
function _i() {
  return ``;
}
var vi = `Go to the Next Month`;
function yi(e, t) {
  return vi;
}
function bi(e) {
  return `Go to the Previous Month`;
}
function xi(e, t, n) {
  return (n ?? new K(t)).format(e, `cccc`);
}
function Si(e, t) {
  return `Week ${e}`;
}
function Ci(e) {
  return `Week Number`;
}
function wi(e) {
  return `Choose the Year`;
}
var Ti = t({
    labelCaption: () => mi,
    labelDay: () => fi,
    labelDayButton: () => di,
    labelGrid: () => pi,
    labelGridcell: () => hi,
    labelMonthDropdown: () => gi,
    labelNav: () => _i,
    labelNext: () => yi,
    labelPrevious: () => bi,
    labelWeekNumber: () => Si,
    labelWeekNumberHeader: () => Ci,
    labelWeekday: () => xi,
    labelYearDropdown: () => wi,
  }),
  Z = (e, t, n) => t || (n ? (typeof n == `function` ? n : (...e) => n) : e);
function Ei(e, t) {
  let n = t.locale?.labels ?? {};
  return {
    ...Ti,
    ...(e ?? {}),
    labelDayButton: Z(di, e?.labelDayButton, n.labelDayButton),
    labelMonthDropdown: Z(gi, e?.labelMonthDropdown, n.labelMonthDropdown),
    labelNext: Z(yi, e?.labelNext, n.labelNext),
    labelPrevious: Z(bi, e?.labelPrevious, n.labelPrevious),
    labelWeekNumber: Z(Si, e?.labelWeekNumber, n.labelWeekNumber),
    labelYearDropdown: Z(wi, e?.labelYearDropdown, n.labelYearDropdown),
    labelGrid: Z(pi, e?.labelGrid, n.labelGrid),
    labelGridcell: Z(hi, e?.labelGridcell, n.labelGridcell),
    labelNav: Z(_i, e?.labelNav, n.labelNav),
    labelWeekNumberHeader: Z(Ci, e?.labelWeekNumberHeader, n.labelWeekNumberHeader),
    labelWeekday: Z(xi, e?.labelWeekday, n.labelWeekday),
  };
}
function Di(e, t, n, r, i) {
  let { startOfMonth: a, startOfYear: o, endOfYear: s, eachMonthOfInterval: c, getMonth: l } = i;
  return c({ start: o(e), end: s(e) }).map((e) => {
    let o = r.formatMonthDropdown(e, i);
    return { value: l(e), label: o, disabled: (t && e < a(t)) || (n && e > a(n)) || !1 };
  });
}
function Oi(e, t = {}, n = {}) {
  let r = { ...t?.[J.Day] };
  return (
    Object.entries(e)
      .filter(([, e]) => e === !0)
      .forEach(([e]) => {
        r = { ...r, ...n?.[e] };
      }),
    r
  );
}
function ki(e, t, n, r) {
  let i = r ?? e.today(),
    a = n ? e.startOfBroadcastWeek(i, e) : t ? e.startOfISOWeek(i) : e.startOfWeek(i),
    o = [];
  for (let t = 0; t < 7; t++) {
    let n = e.addDays(a, t);
    o.push(n);
  }
  return o;
}
function Ai(e, t, n, r, i = !1) {
  if (!e || !t) return;
  let { startOfYear: a, endOfYear: o, eachYearOfInterval: s, getYear: c } = r,
    l = s({ start: a(e), end: o(t) });
  return (
    i && l.reverse(),
    l.map((e) => {
      let t = n.formatYearDropdown(e, r);
      return { value: c(e), label: t, disabled: !1 };
    })
  );
}
function ji(e, t = {}) {
  let { weekStartsOn: n, locale: r } = t,
    i = n ?? r?.options?.weekStartsOn ?? 0,
    a = (t) => {
      let n = typeof t == `number` || typeof t == `string` ? new Date(t) : t;
      return new H(n.getFullYear(), n.getMonth(), n.getDate(), 12, 0, 0, e);
    },
    o = (e) => {
      let t = a(e);
      return new Date(t.getFullYear(), t.getMonth(), t.getDate(), 0, 0, 0, 0);
    };
  return {
    today: () => a(H.tz(e)),
    newDate: (t, n, r) => new H(t, n, r, 12, 0, 0, e),
    startOfDay: (e) => a(e),
    startOfWeek: (e, t) => {
      let n = a(e),
        r = t?.weekStartsOn ?? i,
        o = (n.getDay() - r + 7) % 7;
      return (n.setDate(n.getDate() - o), n);
    },
    startOfISOWeek: (e) => {
      let t = a(e),
        n = (t.getDay() - 1 + 7) % 7;
      return (t.setDate(t.getDate() - n), t);
    },
    startOfMonth: (e) => {
      let t = a(e);
      return (t.setDate(1), t);
    },
    startOfYear: (e) => {
      let t = a(e);
      return (t.setMonth(0, 1), t);
    },
    endOfWeek: (e, t) => {
      let n = a(e),
        r = ((((t?.weekStartsOn ?? i) + 6) % 7) - n.getDay() + 7) % 7;
      return (n.setDate(n.getDate() + r), n);
    },
    endOfISOWeek: (e) => {
      let t = a(e),
        n = (7 - t.getDay()) % 7;
      return (t.setDate(t.getDate() + n), t);
    },
    endOfMonth: (e) => {
      let t = a(e);
      return (t.setMonth(t.getMonth() + 1, 0), t);
    },
    endOfYear: (e) => {
      let t = a(e);
      return (t.setMonth(11, 31), t);
    },
    eachMonthOfInterval: (t) => {
      let n = a(t.start),
        r = a(t.end),
        i = [],
        o = new H(n.getFullYear(), n.getMonth(), 1, 12, 0, 0, e),
        s = r.getFullYear() * 12 + r.getMonth();
      for (; o.getFullYear() * 12 + o.getMonth() <= s; )
        (i.push(new H(o, e)), o.setMonth(o.getMonth() + 1, 1));
      return i;
    },
    addDays: (e, t) => {
      let n = a(e);
      return (n.setDate(n.getDate() + t), n);
    },
    addWeeks: (e, t) => {
      let n = a(e);
      return (n.setDate(n.getDate() + t * 7), n);
    },
    addMonths: (e, t) => {
      let n = a(e);
      return (n.setMonth(n.getMonth() + t), n);
    },
    addYears: (e, t) => {
      let n = a(e);
      return (n.setFullYear(n.getFullYear() + t), n);
    },
    eachYearOfInterval: (t) => {
      let n = a(t.start),
        r = a(t.end),
        i = [],
        o = new H(n.getFullYear(), 0, 1, 12, 0, 0, e);
      for (; o.getFullYear() <= r.getFullYear(); )
        (i.push(new H(o, e)), o.setFullYear(o.getFullYear() + 1, 0, 1));
      return i;
    },
    getWeek: (e, t) =>
      Cn(o(e), {
        weekStartsOn: t?.weekStartsOn ?? i,
        firstWeekContainsDate: t?.firstWeekContainsDate ?? r?.options?.firstWeekContainsDate ?? 1,
      }),
    getISOWeek: (e) => bn(o(e)),
    differenceInCalendarDays: (e, t) => Bt(o(e), o(t)),
    differenceInCalendarMonths: (e, t) => Yt(o(e), o(t)),
  };
}
var Mi = (e) => (e instanceof HTMLElement ? e : null),
  Ni = (e) => [...(e.querySelectorAll(`[data-animated-month]`) ?? [])],
  Pi = (e) => Mi(e.querySelector(`[data-animated-month]`)),
  Fi = (e) => Mi(e.querySelector(`[data-animated-caption]`)),
  Ii = (e) => Mi(e.querySelector(`[data-animated-weeks]`)),
  Li = (e) => Mi(e.querySelector(`[data-animated-nav]`)),
  Ri = (e) => Mi(e.querySelector(`[data-animated-weekdays]`));
function zi(e, t, { classNames: n, months: r, focused: i, dateLib: a }) {
  let o = (0, B.useRef)(null),
    s = (0, B.useRef)(r),
    c = (0, B.useRef)(!1);
  (0, B.useLayoutEffect)(() => {
    let l = s.current;
    if (
      ((s.current = r),
      !t ||
        !e.current ||
        !(e.current instanceof HTMLElement) ||
        r.length === 0 ||
        l.length === 0 ||
        r.length !== l.length)
    )
      return;
    let u = a.isSameMonth(r[0].date, l[0].date),
      d = a.isAfter(r[0].date, l[0].date),
      f = d ? n[X.caption_after_enter] : n[X.caption_before_enter],
      p = d ? n[X.weeks_after_enter] : n[X.weeks_before_enter],
      m = o.current,
      h = e.current.cloneNode(!0);
    if (
      (h instanceof HTMLElement
        ? (Ni(h).forEach((e) => {
            if (!(e instanceof HTMLElement)) return;
            let t = Pi(e);
            t && e.contains(t) && e.removeChild(t);
            let n = Fi(e);
            n && n.classList.remove(f);
            let r = Ii(e);
            r && r.classList.remove(p);
          }),
          (o.current = h))
        : (o.current = null),
      c.current || u || i)
    )
      return;
    let g = m instanceof HTMLElement ? Ni(m) : [],
      _ = Ni(e.current);
    if (
      _?.every((e) => e instanceof HTMLElement) &&
      g &&
      g.every((e) => e instanceof HTMLElement)
    ) {
      c.current = !0;
      let t = [];
      e.current.style.isolation = `isolate`;
      let r = Li(e.current);
      (r && (r.style.zIndex = `1`),
        _.forEach((i, a) => {
          let o = g[a];
          if (!o) return;
          ((i.style.position = `relative`), (i.style.overflow = `hidden`));
          let s = Fi(i);
          s && s.classList.add(f);
          let l = Ii(i);
          l && l.classList.add(p);
          let u = () => {
            ((c.current = !1),
              e.current && (e.current.style.isolation = ``),
              r && (r.style.zIndex = ``),
              s && s.classList.remove(f),
              l && l.classList.remove(p),
              (i.style.position = ``),
              (i.style.overflow = ``),
              i.contains(o) && i.removeChild(o));
          };
          (t.push(u),
            (o.style.pointerEvents = `none`),
            (o.style.position = `absolute`),
            (o.style.overflow = `hidden`),
            o.setAttribute(`aria-hidden`, `true`));
          let m = Ri(o);
          m && (m.style.opacity = `0`);
          let h = Fi(o);
          h &&
            (h.classList.add(d ? n[X.caption_before_exit] : n[X.caption_after_exit]),
            h.addEventListener(`animationend`, u));
          let _ = Ii(o);
          (_ && _.classList.add(d ? n[X.weeks_before_exit] : n[X.weeks_after_exit]),
            i.insertBefore(o, i.firstChild));
        }));
    }
  });
}
function Bi(e, t, n, r) {
  let i = e[0],
    a = e[e.length - 1],
    { ISOWeek: o, fixedWeeks: s, broadcastCalendar: c } = n ?? {},
    {
      addDays: l,
      differenceInCalendarDays: u,
      differenceInCalendarMonths: d,
      endOfBroadcastWeek: f,
      endOfISOWeek: p,
      endOfMonth: m,
      endOfWeek: h,
      isAfter: g,
      startOfBroadcastWeek: _,
      startOfISOWeek: v,
      startOfWeek: y,
    } = r,
    b = c ? _(i, r) : o ? v(i) : y(i),
    x = c ? f(a) : o ? p(m(a)) : h(m(a)),
    S = t && (c ? f(t) : o ? p(t) : h(t)),
    C = u(S && g(x, S) ? S : x, b),
    w = d(a, i) + 1,
    T = [];
  for (let e = 0; e <= C; e++) {
    let t = l(b, e);
    T.push(t);
  }
  let E = (c ? 35 : 42) * w;
  if (s && T.length < E) {
    let e = E - T.length;
    for (let t = 0; t < e; t++) {
      let e = l(T[T.length - 1], 1);
      T.push(e);
    }
  }
  return T;
}
function Vi(e) {
  let t = [];
  return e.reduce((e, n) => {
    let r = n.weeks.reduce((e, t) => e.concat(t.days.slice()), t.slice());
    return e.concat(r.slice());
  }, t.slice());
}
function Hi(e, t, n, r) {
  let { numberOfMonths: i = 1 } = n,
    a = [];
  for (let n = 0; n < i; n++) {
    let i = r.addMonths(e, n);
    if (t && i > t) break;
    a.push(i);
  }
  return a;
}
function Ui(e, t, n, r) {
  let { month: i, defaultMonth: a, today: o = r.today(), numberOfMonths: s = 1 } = e,
    c = i || a || o,
    { differenceInCalendarMonths: l, addMonths: u, startOfMonth: d } = r;
  return (n && l(n, c) < s - 1 && (c = u(n, -1 * (s - 1))), t && l(c, t) < 0 && (c = t), d(c));
}
function Wi(e, t, n, r) {
  let {
      addDays: i,
      endOfBroadcastWeek: a,
      endOfISOWeek: o,
      endOfMonth: s,
      endOfWeek: c,
      getISOWeek: l,
      getWeek: u,
      startOfBroadcastWeek: d,
      startOfISOWeek: f,
      startOfWeek: p,
    } = r,
    m = e.reduce((e, m) => {
      let h = n.broadcastCalendar ? d(m, r) : n.ISOWeek ? f(m) : p(m),
        g = n.broadcastCalendar ? a(m) : n.ISOWeek ? o(s(m)) : c(s(m)),
        _ = t.filter((e) => e >= h && e <= g),
        v = n.broadcastCalendar ? 35 : 42;
      if (n.fixedWeeks && _.length < v) {
        let e = t.filter((e) => {
          let t = v - _.length;
          return e > g && e <= i(g, t);
        });
        _.push(...e);
      }
      let y = new lr(
        m,
        _.reduce((e, t) => {
          let i = n.ISOWeek ? l(t) : u(t),
            a = e.find((e) => e.weekNumber === i),
            o = new cr(t, m, r);
          return (a ? a.days.push(o) : e.push(new ur(i, [o])), e);
        }, []),
      );
      return (e.push(y), e);
    }, []);
  return n.reverseMonths ? m.reverse() : m;
}
function Gi(e, t) {
  let { startMonth: n, endMonth: r } = e,
    {
      startOfYear: i,
      startOfDay: a,
      startOfMonth: o,
      endOfMonth: s,
      addYears: c,
      endOfYear: l,
      newDate: u,
      today: d,
    } = t,
    { fromYear: f, toYear: p, fromMonth: m, toMonth: h } = e;
  (!n && m && (n = m),
    !n && f && (n = t.newDate(f, 0, 1)),
    !r && h && (r = h),
    !r && p && (r = u(p, 11, 31)));
  let g = e.captionLayout === `dropdown` || e.captionLayout === `dropdown-years`;
  return (
    n ? (n = o(n)) : f ? (n = u(f, 0, 1)) : !n && g && (n = i(c(e.today ?? d(), -100))),
    r ? (r = s(r)) : p ? (r = u(p, 11, 31)) : !r && g && (r = l(e.today ?? d())),
    [n && a(n), r && a(r)]
  );
}
function Ki(e, t, n, r) {
  if (n.disableNavigation) return;
  let { pagedNavigation: i, numberOfMonths: a = 1 } = n,
    { startOfMonth: o, addMonths: s, differenceInCalendarMonths: c } = r,
    l = i ? a : 1,
    u = o(e);
  if (!t || !(c(t, e) < a)) return s(u, l);
}
function qi(e, t, n, r) {
  if (n.disableNavigation) return;
  let { pagedNavigation: i, numberOfMonths: a } = n,
    { startOfMonth: o, addMonths: s, differenceInCalendarMonths: c } = r,
    l = i ? (a ?? 1) : 1,
    u = o(e);
  if (!t || !(c(u, t) <= 0)) return s(u, -l);
}
function Ji(e) {
  return e.reduce((e, t) => e.concat(t.weeks.slice()), [].slice());
}
function Yi(e, t) {
  let [n, r] = (0, B.useState)(e);
  return [t === void 0 ? n : t, r];
}
function Xi(e, t) {
  let [n, r] = Gi(e, t),
    { startOfMonth: i, endOfMonth: a } = t,
    o = Ui(e, n, r, t),
    [s, c] = Yi(o, e.month ? o : void 0);
  (0, B.useEffect)(() => {
    c(Ui(e, n, r, t));
  }, [e.timeZone]);
  let {
      months: l,
      weeks: u,
      days: d,
      previousMonth: f,
      nextMonth: p,
    } = (0, B.useMemo)(() => {
      let i = Hi(s, r, { numberOfMonths: e.numberOfMonths }, t),
        o = Wi(
          i,
          Bi(
            i,
            e.endMonth ? a(e.endMonth) : void 0,
            {
              ISOWeek: e.ISOWeek,
              fixedWeeks: e.fixedWeeks,
              broadcastCalendar: e.broadcastCalendar,
            },
            t,
          ),
          {
            broadcastCalendar: e.broadcastCalendar,
            fixedWeeks: e.fixedWeeks,
            ISOWeek: e.ISOWeek,
            reverseMonths: e.reverseMonths,
          },
          t,
        );
      return {
        months: o,
        weeks: Ji(o),
        days: Vi(o),
        previousMonth: qi(s, n, e, t),
        nextMonth: Ki(s, r, e, t),
      };
    }, [
      t,
      s.getTime(),
      r?.getTime(),
      n?.getTime(),
      e.disableNavigation,
      e.broadcastCalendar,
      e.endMonth?.getTime(),
      e.fixedWeeks,
      e.ISOWeek,
      e.numberOfMonths,
      e.pagedNavigation,
      e.reverseMonths,
    ]),
    { disableNavigation: m, onMonthChange: h } = e,
    g = (e) => u.some((t) => t.days.some((t) => t.isEqualTo(e))),
    _ = (e) => {
      if (m) return;
      let t = i(e);
      (n && t < i(n) && (t = i(n)), r && t > i(r) && (t = i(r)), c(t), h?.(t));
    };
  return {
    months: l,
    weeks: u,
    days: d,
    navStart: n,
    navEnd: r,
    previousMonth: f,
    nextMonth: p,
    goToMonth: _,
    goToDay: (e) => {
      g(e) || _(e.date);
    },
  };
}
var Zi;
(function (e) {
  ((e[(e.Today = 0)] = `Today`),
    (e[(e.Selected = 1)] = `Selected`),
    (e[(e.LastFocused = 2)] = `LastFocused`),
    (e[(e.FocusedModifier = 3)] = `FocusedModifier`));
})((Zi ||= {}));
function Qi(e) {
  return !e[Y.disabled] && !e[Y.hidden] && !e[Y.outside];
}
function $i(e, t, n, r) {
  let i,
    a = -1;
  for (let o of e) {
    let e = t(o);
    Qi(e) &&
      (e[Y.focused] && a < Zi.FocusedModifier
        ? ((i = o), (a = Zi.FocusedModifier))
        : r?.isEqualTo(o) && a < Zi.LastFocused
          ? ((i = o), (a = Zi.LastFocused))
          : n(o.date) && a < Zi.Selected
            ? ((i = o), (a = Zi.Selected))
            : e[Y.today] && a < Zi.Today && ((i = o), (a = Zi.Today)));
  }
  return ((i ||= e.find((e) => Qi(t(e)))), i);
}
function ea(e, t, n, r, i, a, o) {
  let { ISOWeek: s, broadcastCalendar: c } = a,
    {
      addDays: l,
      addMonths: u,
      addWeeks: d,
      addYears: f,
      endOfBroadcastWeek: p,
      endOfISOWeek: m,
      endOfWeek: h,
      max: g,
      min: _,
      startOfBroadcastWeek: v,
      startOfISOWeek: y,
      startOfWeek: b,
    } = o,
    x = {
      day: l,
      week: d,
      month: u,
      year: f,
      startOfWeek: (e) => (c ? v(e, o) : s ? y(e) : b(e)),
      endOfWeek: (e) => (c ? p(e) : s ? m(e) : h(e)),
    }[e](n, t === `after` ? 1 : -1);
  return (t === `before` && r ? (x = g([r, x])) : t === `after` && i && (x = _([i, x])), x);
}
function ta(e, t, n, r, i, a, o, s = 0) {
  if (s > 365) return;
  let c = ea(e, t, n.date, r, i, a, o),
    l = !!(a.disabled && Jr(c, a.disabled, o)),
    u = !!(a.hidden && Jr(c, a.hidden, o)),
    d = new cr(c, c, o);
  return !l && !u ? d : ta(e, t, d, r, i, a, o, s + 1);
}
function na(e, t, n, r, i) {
  let { autoFocus: a } = e,
    [o, s] = (0, B.useState)(),
    c = $i(t.days, n, r || (() => !1), o),
    [l, u] = (0, B.useState)(a ? c : void 0);
  return {
    isFocusTarget: (e) => !!c?.isEqualTo(e),
    setFocused: u,
    focused: l,
    blur: () => {
      (s(l), u(void 0));
    },
    moveFocus: (n, r) => {
      if (!l) return;
      let a = ta(n, r, l, t.navStart, t.navEnd, e, i);
      a && ((e.disableNavigation && !t.days.some((e) => e.isEqualTo(a))) || (t.goToDay(a), u(a)));
    },
  };
}
function ra(e, t) {
  let { selected: n, required: r, onSelect: i } = e,
    [a, o] = Yi(n, i ? n : void 0),
    s = i ? n : a,
    { isSameDay: c } = t,
    l = (e) => s?.some((t) => c(t, e)) ?? !1,
    { min: u, max: d } = e;
  return {
    selected: s,
    select: (e, t, n) => {
      let a = [...(s ?? [])];
      if (l(e)) {
        if (s?.length === u || (r && s?.length === 1)) return;
        a = s?.filter((t) => !c(t, e));
      } else a = s?.length === d ? [e] : [...a, e];
      return (i || o(a), i?.(a, e, t, n), a);
    },
    isSelected: l,
  };
}
function ia(e, t, n = 0, r = 0, i = !1, a = q) {
  let { from: o, to: s } = t || {},
    { isSameDay: c, isAfter: l, isBefore: u } = a,
    d;
  if (!o && !s) d = { from: e, to: n > 0 ? void 0 : e };
  else if (o && !s)
    d = c(o, e)
      ? n === 0
        ? { from: o, to: e }
        : i
          ? { from: o, to: void 0 }
          : void 0
      : u(e, o)
        ? { from: e, to: o }
        : { from: o, to: e };
  else if (o && s)
    if (c(o, e) && c(s, e)) d = i ? { from: o, to: s } : void 0;
    else if (c(o, e)) d = { from: o, to: n > 0 ? void 0 : e };
    else if (c(s, e)) d = { from: e, to: n > 0 ? void 0 : e };
    else if (u(e, o)) d = { from: e, to: s };
    else if (l(e, o)) d = { from: o, to: e };
    else if (l(e, s)) d = { from: o, to: e };
    else throw Error(`Invalid range`);
  if (d?.from && d?.to) {
    let t = a.differenceInCalendarDays(d.to, d.from);
    ((r > 0 && t > r) || (n > 1 && t < n)) && (d = { from: e, to: void 0 });
  }
  return d;
}
function aa(e, t, n = q) {
  let r = Array.isArray(t) ? t : [t],
    i = e.from,
    a = n.differenceInCalendarDays(e.to, e.from),
    o = Math.min(a, 6);
  for (let e = 0; e <= o; e++) {
    if (r.includes(i.getDay())) return !0;
    i = n.addDays(i, 1);
  }
  return !1;
}
function oa(e, t, n = q) {
  return Vr(e, t.from, !1, n) || Vr(e, t.to, !1, n) || Vr(t, e.from, !1, n) || Vr(t, e.to, !1, n);
}
function sa(e, t, n = q) {
  let r = Array.isArray(t) ? t : [t];
  if (
    r
      .filter((e) => typeof e != `function`)
      .some((t) =>
        typeof t == `boolean`
          ? t
          : n.isDate(t)
            ? Vr(e, t, !1, n)
            : qr(t, n)
              ? t.some((t) => Vr(e, t, !1, n))
              : Ur(t)
                ? t.from && t.to
                  ? oa(e, { from: t.from, to: t.to }, n)
                  : !1
                : Kr(t)
                  ? aa(e, t.dayOfWeek, n)
                  : Hr(t)
                    ? n.isAfter(t.before, t.after)
                      ? oa(e, { from: n.addDays(t.after, 1), to: n.addDays(t.before, -1) }, n)
                      : Jr(e.from, t, n) || Jr(e.to, t, n)
                    : Wr(t) || Gr(t)
                      ? Jr(e.from, t, n) || Jr(e.to, t, n)
                      : !1,
      )
  )
    return !0;
  let i = r.filter((e) => typeof e == `function`);
  if (i.length) {
    let t = e.from,
      r = n.differenceInCalendarDays(e.to, e.from);
    for (let e = 0; e <= r; e++) {
      if (i.some((e) => e(t))) return !0;
      t = n.addDays(t, 1);
    }
  }
  return !1;
}
function ca(e, t) {
  let {
      disabled: n,
      excludeDisabled: r,
      resetOnSelect: i,
      selected: a,
      required: o,
      onSelect: s,
    } = e,
    [c, l] = Yi(a, s ? a : void 0),
    u = s ? a : c;
  return {
    selected: u,
    select: (a, c, d) => {
      let { min: f, max: p } = e,
        m;
      if (a) {
        let e = u?.from,
          n = u?.to,
          r = !!e && !!n,
          s = !!e && !!n && t.isSameDay(e, n) && t.isSameDay(a, e);
        m =
          i && (r || !u?.from)
            ? !o && s
              ? void 0
              : { from: a, to: void 0 }
            : ia(a, u, f, p, o, t);
      }
      return (
        r &&
          n &&
          m?.from &&
          m.to &&
          sa({ from: m.from, to: m.to }, n, t) &&
          ((m.from = a), (m.to = void 0)),
        s || l(m),
        s?.(m, a, c, d),
        m
      );
    },
    isSelected: (e) => u && Vr(u, e, !1, t),
  };
}
function la(e, t) {
  let { selected: n, required: r, onSelect: i } = e,
    [a, o] = Yi(n, i ? n : void 0),
    s = i ? n : a,
    { isSameDay: c } = t;
  return {
    selected: s,
    select: (e, t, n) => {
      let a = e;
      return (!r && s && s && c(e, s) && (a = void 0), i || o(a), i?.(a, e, t, n), a);
    },
    isSelected: (e) => (s ? c(s, e) : !1),
  };
}
function ua(e, t) {
  let n = la(e, t),
    r = ra(e, t),
    i = ca(e, t);
  switch (e.mode) {
    case `single`:
      return n;
    case `multiple`:
      return r;
    case `range`:
      return i;
    default:
      return;
  }
}
function Q(e, t) {
  return e instanceof H && e.timeZone === t ? e : new H(e, t);
}
function da(e, t, n) {
  if (!n) return Q(e, t);
  let r = Q(e, t),
    i = new H(r.getFullYear(), r.getMonth(), r.getDate(), 12, 0, 0, t);
  return new Date(i.getTime());
}
function fa(e, t, n) {
  return typeof e == `boolean` || typeof e == `function`
    ? e
    : e instanceof Date
      ? da(e, t, n)
      : Array.isArray(e)
        ? e.map((e) => (e instanceof Date ? da(e, t, n) : e))
        : Ur(e)
          ? { ...e, from: e.from ? Q(e.from, t) : e.from, to: e.to ? Q(e.to, t) : e.to }
          : Hr(e)
            ? { before: da(e.before, t, n), after: da(e.after, t, n) }
            : Wr(e)
              ? { after: da(e.after, t, n) }
              : Gr(e)
                ? { before: da(e.before, t, n) }
                : e;
}
function pa(e, t, n) {
  return e && (Array.isArray(e) ? e.map((e) => fa(e, t, n)) : fa(e, t, n));
}
function ma(e) {
  let t = e,
    n = t.timeZone;
  if (
    n &&
    ((t = { ...e, timeZone: n }),
    (t.today &&= Q(t.today, n)),
    (t.month &&= Q(t.month, n)),
    (t.defaultMonth &&= Q(t.defaultMonth, n)),
    (t.startMonth &&= Q(t.startMonth, n)),
    (t.endMonth &&= Q(t.endMonth, n)),
    t.mode === `single` && t.selected
      ? (t.selected = Q(t.selected, n))
      : t.mode === `multiple` && t.selected
        ? (t.selected = t.selected?.map((e) => Q(e, n)))
        : t.mode === `range` &&
          t.selected &&
          (t.selected = {
            from: t.selected.from ? Q(t.selected.from, n) : t.selected.from,
            to: t.selected.to ? Q(t.selected.to, n) : t.selected.to,
          }),
    t.disabled !== void 0 && (t.disabled = pa(t.disabled, n)),
    t.hidden !== void 0 && (t.hidden = pa(t.hidden, n)),
    t.modifiers)
  ) {
    let e = {};
    (Object.keys(t.modifiers).forEach((r) => {
      e[r] = pa(t.modifiers?.[r], n);
    }),
      (t.modifiers = e));
  }
  let {
    components: r,
    formatters: i,
    labels: a,
    dateLib: o,
    locale: s,
    classNames: c,
  } = (0, B.useMemo)(() => {
    let e = { ...sr, ...t.locale },
      n = t.broadcastCalendar ? 1 : t.weekStartsOn,
      r = t.noonSafe && t.timeZone ? ji(t.timeZone, { weekStartsOn: n, locale: e }) : void 0,
      i = t.dateLib && r ? { ...r, ...t.dateLib } : (t.dateLib ?? r),
      a = new K(
        {
          locale: e,
          weekStartsOn: n,
          firstWeekContainsDate: t.firstWeekContainsDate,
          useAdditionalWeekYearTokens: t.useAdditionalWeekYearTokens,
          useAdditionalDayOfYearTokens: t.useAdditionalDayOfYearTokens,
          timeZone: t.timeZone,
          numerals: t.numerals,
        },
        i,
      );
    return {
      dateLib: a,
      components: Zr(t.components),
      formatters: ui(t.formatters),
      labels: Ei(t.labels, a.options),
      locale: e,
      classNames: { ...$r(), ...t.classNames },
    };
  }, [
    t.locale,
    t.broadcastCalendar,
    t.weekStartsOn,
    t.firstWeekContainsDate,
    t.useAdditionalWeekYearTokens,
    t.useAdditionalDayOfYearTokens,
    t.timeZone,
    t.numerals,
    t.dateLib,
    t.noonSafe,
    t.components,
    t.formatters,
    t.labels,
    t.classNames,
  ]);
  t.today || (t = { ...t, today: o.today() });
  let {
      captionLayout: l,
      mode: u,
      navLayout: d,
      numberOfMonths: f = 1,
      onDayBlur: p,
      onDayClick: m,
      onDayFocus: h,
      onDayKeyDown: g,
      onDayMouseEnter: _,
      onDayMouseLeave: v,
      onNextClick: y,
      onPrevClick: b,
      showWeekNumber: x,
      styles: S,
    } = t,
    {
      formatCaption: C,
      formatDay: w,
      formatMonthDropdown: T,
      formatWeekNumber: E,
      formatWeekNumberHeader: ee,
      formatWeekdayName: D,
      formatYearDropdown: O,
    } = i,
    k = Xi(t, o),
    {
      days: A,
      months: j,
      navStart: M,
      navEnd: N,
      previousMonth: P,
      nextMonth: F,
      goToMonth: I,
    } = k,
    L = Yr(A, t, M, N, o),
    { isSelected: te, select: ne, selected: re } = ua(t, o) ?? {},
    {
      blur: R,
      focused: z,
      isFocusTarget: ie,
      moveFocus: ae,
      setFocused: oe,
    } = na(t, k, L, te ?? (() => !1), o),
    {
      labelDayButton: se,
      labelGridcell: ce,
      labelGrid: le,
      labelMonthDropdown: ue,
      labelNav: de,
      labelPrevious: fe,
      labelNext: pe,
      labelWeekday: me,
      labelWeekNumber: he,
      labelWeekNumberHeader: ge,
      labelYearDropdown: _e,
    } = a,
    ve = (0, B.useMemo)(
      () => ki(o, t.ISOWeek, t.broadcastCalendar, t.today),
      [o, t.ISOWeek, t.broadcastCalendar, t.today],
    ),
    ye = u !== void 0 || m !== void 0,
    be = (0, B.useCallback)(() => {
      P && (I(P), b?.(P));
    }, [P, I, b]),
    xe = (0, B.useCallback)(() => {
      F && (I(F), y?.(F));
    }, [I, F, y]),
    Se = (0, B.useCallback)(
      (e, t) => (n) => {
        (n.preventDefault(),
          n.stopPropagation(),
          oe(e),
          !t.disabled && (ne?.(e.date, t, n), m?.(e.date, t, n)));
      },
      [ne, m, oe],
    ),
    Ce = (0, B.useCallback)(
      (e, t) => (n) => {
        (oe(e), h?.(e.date, t, n));
      },
      [h, oe],
    ),
    we = (0, B.useCallback)(
      (e, t) => (n) => {
        (R(), p?.(e.date, t, n));
      },
      [R, p],
    ),
    Te = (0, B.useCallback)(
      (e, n) => (r) => {
        let i = {
          ArrowLeft: [r.shiftKey ? `month` : `day`, t.dir === `rtl` ? `after` : `before`],
          ArrowRight: [r.shiftKey ? `month` : `day`, t.dir === `rtl` ? `before` : `after`],
          ArrowDown: [r.shiftKey ? `year` : `week`, `after`],
          ArrowUp: [r.shiftKey ? `year` : `week`, `before`],
          PageUp: [r.shiftKey ? `year` : `month`, `before`],
          PageDown: [r.shiftKey ? `year` : `month`, `after`],
          Home: [`startOfWeek`, `before`],
          End: [`endOfWeek`, `after`],
        };
        if (i[r.key]) {
          (r.preventDefault(), r.stopPropagation());
          let [e, t] = i[r.key];
          ae(e, t);
        }
        g?.(e.date, n, r);
      },
      [ae, g, t.dir],
    ),
    Ee = (0, B.useCallback)(
      (e, t) => (n) => {
        _?.(e.date, t, n);
      },
      [_],
    ),
    De = (0, B.useCallback)(
      (e, t) => (n) => {
        v?.(e.date, t, n);
      },
      [v],
    ),
    Oe = (0, B.useCallback)(
      (e) => (t) => {
        let n = Number(t.target.value);
        I(o.setMonth(o.startOfMonth(e), n));
      },
      [o, I],
    ),
    ke = (0, B.useCallback)(
      (e) => (t) => {
        let n = Number(t.target.value);
        I(o.setYear(o.startOfMonth(e), n));
      },
      [o, I],
    ),
    { className: Ae, style: je } = (0, B.useMemo)(
      () => ({
        className: [c[J.Root], t.className].filter(Boolean).join(` `),
        style: { ...S?.[J.Root], ...t.style },
      }),
      [c, t.className, t.style, S],
    ),
    Me = Qr(t),
    V = (0, B.useRef)(null);
  zi(V, !!t.animate, { classNames: c, months: j, focused: z, dateLib: o });
  let Ne = {
    dayPickerProps: t,
    selected: re,
    select: ne,
    isSelected: te,
    months: j,
    nextMonth: F,
    previousMonth: P,
    goToMonth: I,
    getModifiers: L,
    components: r,
    classNames: c,
    styles: S,
    labels: a,
    formatters: i,
  };
  return B.createElement(
    wr.Provider,
    { value: Ne },
    B.createElement(
      r.Root,
      {
        rootRef: t.animate ? V : void 0,
        className: Ae,
        style: je,
        dir: t.dir,
        id: t.id,
        lang: t.lang ?? s.code,
        nonce: t.nonce,
        title: t.title,
        role: t.role,
        "aria-label": t[`aria-label`],
        "aria-labelledby": t[`aria-labelledby`],
        ...Me,
      },
      B.createElement(
        r.Months,
        { className: c[J.Months], style: S?.[J.Months] },
        !t.hideNavigation &&
          !d &&
          B.createElement(r.Nav, {
            "data-animated-nav": t.animate ? `true` : void 0,
            className: c[J.Nav],
            style: S?.[J.Nav],
            "aria-label": de(),
            onPreviousClick: be,
            onNextClick: xe,
            previousMonth: P,
            nextMonth: F,
          }),
        j.map((e, n) =>
          B.createElement(
            r.Month,
            {
              "data-animated-month": t.animate ? `true` : void 0,
              className: c[J.Month],
              style: S?.[J.Month],
              key: n,
              displayIndex: n,
              calendarMonth: e,
            },
            d === `around` &&
              !t.hideNavigation &&
              n === 0 &&
              B.createElement(
                r.PreviousMonthButton,
                {
                  type: `button`,
                  className: c[J.PreviousMonthButton],
                  tabIndex: P ? void 0 : -1,
                  "aria-disabled": P ? void 0 : !0,
                  "aria-label": fe(P),
                  onClick: be,
                  "data-animated-button": t.animate ? `true` : void 0,
                },
                B.createElement(r.Chevron, {
                  disabled: P ? void 0 : !0,
                  className: c[J.Chevron],
                  orientation: t.dir === `rtl` ? `right` : `left`,
                }),
              ),
            B.createElement(
              r.MonthCaption,
              {
                "data-animated-caption": t.animate ? `true` : void 0,
                className: c[J.MonthCaption],
                style: S?.[J.MonthCaption],
                calendarMonth: e,
                displayIndex: n,
              },
              l?.startsWith(`dropdown`)
                ? B.createElement(
                    r.DropdownNav,
                    { className: c[J.Dropdowns], style: S?.[J.Dropdowns] },
                    (() => {
                      let n =
                          l === `dropdown` || l === `dropdown-months`
                            ? B.createElement(r.MonthsDropdown, {
                                key: `month`,
                                className: c[J.MonthsDropdown],
                                "aria-label": ue(),
                                classNames: c,
                                components: r,
                                disabled: !!t.disableNavigation,
                                onChange: Oe(e.date),
                                options: Di(e.date, M, N, i, o),
                                style: S?.[J.Dropdown],
                                value: o.getMonth(e.date),
                              })
                            : B.createElement(`span`, { key: `month` }, T(e.date, o)),
                        a =
                          l === `dropdown` || l === `dropdown-years`
                            ? B.createElement(r.YearsDropdown, {
                                key: `year`,
                                className: c[J.YearsDropdown],
                                "aria-label": _e(o.options),
                                classNames: c,
                                components: r,
                                disabled: !!t.disableNavigation,
                                onChange: ke(e.date),
                                options: Ai(M, N, i, o, !!t.reverseYears),
                                style: S?.[J.Dropdown],
                                value: o.getYear(e.date),
                              })
                            : B.createElement(`span`, { key: `year` }, O(e.date, o));
                      return o.getMonthYearOrder() === `year-first` ? [a, n] : [n, a];
                    })(),
                    B.createElement(
                      `span`,
                      {
                        role: `status`,
                        "aria-live": `polite`,
                        style: {
                          border: 0,
                          clip: `rect(0 0 0 0)`,
                          height: `1px`,
                          margin: `-1px`,
                          overflow: `hidden`,
                          padding: 0,
                          position: `absolute`,
                          width: `1px`,
                          whiteSpace: `nowrap`,
                          wordWrap: `normal`,
                        },
                      },
                      C(e.date, o.options, o),
                    ),
                  )
                : B.createElement(
                    r.CaptionLabel,
                    { className: c[J.CaptionLabel], role: `status`, "aria-live": `polite` },
                    C(e.date, o.options, o),
                  ),
            ),
            d === `around` &&
              !t.hideNavigation &&
              n === f - 1 &&
              B.createElement(
                r.NextMonthButton,
                {
                  type: `button`,
                  className: c[J.NextMonthButton],
                  tabIndex: F ? void 0 : -1,
                  "aria-disabled": F ? void 0 : !0,
                  "aria-label": pe(F),
                  onClick: xe,
                  "data-animated-button": t.animate ? `true` : void 0,
                },
                B.createElement(r.Chevron, {
                  disabled: F ? void 0 : !0,
                  className: c[J.Chevron],
                  orientation: t.dir === `rtl` ? `left` : `right`,
                }),
              ),
            n === f - 1 &&
              d === `after` &&
              !t.hideNavigation &&
              B.createElement(r.Nav, {
                "data-animated-nav": t.animate ? `true` : void 0,
                className: c[J.Nav],
                style: S?.[J.Nav],
                "aria-label": de(),
                onPreviousClick: be,
                onNextClick: xe,
                previousMonth: P,
                nextMonth: F,
              }),
            B.createElement(
              r.MonthGrid,
              {
                role: `grid`,
                "aria-multiselectable": u === `multiple` || u === `range`,
                "aria-label": le(e.date, o.options, o) || void 0,
                className: c[J.MonthGrid],
                style: S?.[J.MonthGrid],
              },
              !t.hideWeekdays &&
                B.createElement(
                  r.Weekdays,
                  {
                    "data-animated-weekdays": t.animate ? `true` : void 0,
                    className: c[J.Weekdays],
                    style: S?.[J.Weekdays],
                  },
                  x &&
                    B.createElement(
                      r.WeekNumberHeader,
                      {
                        "aria-label": ge(o.options),
                        className: c[J.WeekNumberHeader],
                        style: S?.[J.WeekNumberHeader],
                        scope: `col`,
                      },
                      ee(),
                    ),
                  ve.map((e) =>
                    B.createElement(
                      r.Weekday,
                      {
                        "aria-label": me(e, o.options, o),
                        className: c[J.Weekday],
                        key: String(e),
                        style: S?.[J.Weekday],
                        scope: `col`,
                      },
                      D(e, o.options, o),
                    ),
                  ),
                ),
              B.createElement(
                r.Weeks,
                {
                  "data-animated-weeks": t.animate ? `true` : void 0,
                  className: c[J.Weeks],
                  style: S?.[J.Weeks],
                },
                e.weeks.map((e) =>
                  B.createElement(
                    r.Week,
                    { className: c[J.Week], key: e.weekNumber, style: S?.[J.Week], week: e },
                    x &&
                      B.createElement(
                        r.WeekNumber,
                        {
                          week: e,
                          style: S?.[J.WeekNumber],
                          "aria-label": he(e.weekNumber, { locale: s }),
                          className: c[J.WeekNumber],
                          scope: `row`,
                          role: `rowheader`,
                        },
                        E(e.weekNumber, o),
                      ),
                    e.days.map((e) => {
                      let { date: n } = e,
                        i = L(e);
                      if (
                        ((i[Y.focused] = !i.hidden && !!z?.isEqualTo(e)),
                        (i[gr.selected] = te?.(n) || i.selected),
                        Ur(re))
                      ) {
                        let { from: e, to: t } = re;
                        ((i[gr.range_start] = !!(e && t && o.isSameDay(n, e))),
                          (i[gr.range_end] = !!(e && t && o.isSameDay(n, t))),
                          (i[gr.range_middle] = Vr(re, n, !0, o)));
                      }
                      let a = Oi(i, S, t.modifiersStyles),
                        s = Xr(i, c, t.modifiersClassNames),
                        l = !ye && !i.hidden ? ce(n, i, o.options, o) : void 0;
                      return B.createElement(
                        r.Day,
                        {
                          key: `${e.isoDate}_${e.displayMonthId}`,
                          day: e,
                          modifiers: i,
                          className: s.join(` `),
                          style: a,
                          role: `gridcell`,
                          "aria-selected": i.selected || void 0,
                          "aria-label": l,
                          "data-day": e.isoDate,
                          "data-month": e.outside ? e.dateMonthId : void 0,
                          "data-selected": i.selected || void 0,
                          "data-disabled": i.disabled || void 0,
                          "data-hidden": i.hidden || void 0,
                          "data-outside": e.outside || void 0,
                          "data-focused": i.focused || void 0,
                          "data-today": i.today || void 0,
                        },
                        !i.hidden && ye
                          ? B.createElement(
                              r.DayButton,
                              {
                                className: c[J.DayButton],
                                style: S?.[J.DayButton],
                                type: `button`,
                                day: e,
                                modifiers: i,
                                disabled: (!i.focused && i.disabled) || void 0,
                                "aria-disabled": (i.focused && i.disabled) || void 0,
                                tabIndex: ie(e) ? 0 : -1,
                                "aria-label": se(n, i, o.options, o),
                                onClick: Se(e, i),
                                onBlur: we(e, i),
                                onFocus: Ce(e, i),
                                onKeyDown: Te(e, i),
                                onMouseEnter: Ee(e, i),
                                onMouseLeave: De(e, i),
                              },
                              w(n, o.options, o),
                            )
                          : !i.hidden && w(e.date, o.options, o),
                      );
                    }),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      t.footer &&
        B.createElement(
          r.Footer,
          { className: c[J.Footer], style: S?.[J.Footer], role: `status`, "aria-live": `polite` },
          t.footer,
        ),
    ),
  );
}
function ha({
  className: e,
  classNames: t,
  showOutsideDays: n = !0,
  captionLayout: r = `label`,
  buttonVariant: i = `ghost`,
  formatters: a,
  components: o,
  ...s
}) {
  let c = $r();
  return (0, V.jsx)(ma, {
    showOutsideDays: n,
    className: y(
      `bg-background group/calendar p-3 [--cell-size:2rem] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent`,
      String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
      String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
      e,
    ),
    captionLayout: r,
    formatters: {
      formatMonthDropdown: (e) => e.toLocaleString(`default`, { month: `short` }),
      ...a,
    },
    classNames: {
      root: y(`w-fit`, c.root),
      months: y(`relative flex flex-col gap-4 md:flex-row`, c.months),
      month: y(`flex w-full flex-col gap-4`, c.month),
      nav: y(`absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1`, c.nav),
      button_previous: y(
        _({ variant: i }),
        `h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50`,
        c.button_previous,
      ),
      button_next: y(
        _({ variant: i }),
        `h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50`,
        c.button_next,
      ),
      month_caption: y(
        `flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)`,
        c.month_caption,
      ),
      dropdowns: y(
        `flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium`,
        c.dropdowns,
      ),
      dropdown_root: y(
        `has-focus:border-ring border-input shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] relative rounded-md border`,
        c.dropdown_root,
      ),
      dropdown: y(`bg-popover absolute inset-0 opacity-0`, c.dropdown),
      caption_label: y(
        `select-none font-medium`,
        r === `label`
          ? `text-sm`
          : `[&>svg]:text-muted-foreground flex h-8 items-center gap-1 rounded-md pl-2 pr-1 text-sm [&>svg]:size-3.5`,
        c.caption_label,
      ),
      table: `w-full border-collapse`,
      weekdays: y(`flex`, c.weekdays),
      weekday: y(
        `text-muted-foreground flex-1 select-none rounded-md text-[0.8rem] font-normal`,
        c.weekday,
      ),
      week: y(`mt-2 flex w-full`, c.week),
      week_number_header: y(`w-(--cell-size) select-none`, c.week_number_header),
      week_number: y(`text-muted-foreground select-none text-[0.8rem]`, c.week_number),
      day: y(
        `group/day relative aspect-square h-full w-full select-none p-0 text-center [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md`,
        c.day,
      ),
      range_start: y(`bg-accent rounded-l-md`, c.range_start),
      range_middle: y(`rounded-none`, c.range_middle),
      range_end: y(`bg-accent rounded-r-md`, c.range_end),
      today: y(
        `bg-accent text-accent-foreground rounded-md data-[selected=true]:rounded-none`,
        c.today,
      ),
      outside: y(`text-muted-foreground aria-selected:text-muted-foreground`, c.outside),
      disabled: y(`text-muted-foreground opacity-50`, c.disabled),
      hidden: y(`invisible`, c.hidden),
      ...t,
    },
    components: {
      Root: ({ className: e, rootRef: t, ...n }) =>
        (0, V.jsx)(`div`, { "data-slot": `calendar`, ref: t, className: y(e), ...n }),
      Chevron: ({ className: e, orientation: t, ...n }) =>
        t === `left`
          ? (0, V.jsx)(Te, { className: y(`size-4`, e), ...n })
          : t === `right`
            ? (0, V.jsx)(Ee, { className: y(`size-4`, e), ...n })
            : (0, V.jsx)(A, { className: y(`size-4`, e), ...n }),
      DayButton: ga,
      WeekNumber: ({ children: e, ...t }) =>
        (0, V.jsx)(`td`, {
          ...t,
          children: (0, V.jsx)(`div`, {
            className: `flex size-(--cell-size) items-center justify-center text-center`,
            children: e,
          }),
        }),
      ...o,
    },
    ...s,
  });
}
function ga({ className: e, day: t, modifiers: n, ...r }) {
  let i = $r(),
    a = B.useRef(null);
  return (
    B.useEffect(() => {
      n.focused && a.current?.focus();
    }, [n.focused]),
    (0, V.jsx)(T, {
      ref: a,
      variant: `ghost`,
      size: `icon`,
      "data-day": t.date.toLocaleDateString(),
      "data-selected-single": n.selected && !n.range_start && !n.range_end && !n.range_middle,
      "data-range-start": n.range_start,
      "data-range-end": n.range_end,
      "data-range-middle": n.range_middle,
      className: y(
        `data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 flex aspect-square h-auto w-full min-w-(--cell-size) flex-col gap-1 font-normal leading-none data-[range-end=true]:rounded-md data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-md group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] [&>span]:text-xs [&>span]:opacity-70`,
        i.day,
        e,
      ),
      ...r,
    })
  );
}
var _a = e(E(), 1);
function va(e) {
  let t = e + `CollectionProvider`,
    [n, r] = p(t),
    [i, a] = n(t, { collectionRef: { current: null }, itemMap: new Map() }),
    o = (e) => {
      let { scope: t, children: n } = e,
        r = B.useRef(null),
        a = B.useRef(new Map()).current;
      return (0, V.jsx)(i, { scope: t, itemMap: a, collectionRef: r, children: n });
    };
  o.displayName = t;
  let s = e + `CollectionSlot`,
    c = le(s),
    l = B.forwardRef((e, t) => {
      let { scope: n, children: r } = e;
      return (0, V.jsx)(c, { ref: b(t, a(s, n).collectionRef), children: r });
    });
  l.displayName = s;
  let u = e + `CollectionItemSlot`,
    d = `data-radix-collection-item`,
    f = le(u),
    m = B.forwardRef((e, t) => {
      let { scope: n, children: r, ...i } = e,
        o = B.useRef(null),
        s = b(t, o),
        c = a(u, n);
      return (
        B.useEffect(() => (c.itemMap.set(o, { ref: o, ...i }), () => void c.itemMap.delete(o))),
        (0, V.jsx)(f, { [d]: ``, ref: s, children: r })
      );
    });
  m.displayName = u;
  function h(t) {
    let n = a(e + `CollectionConsumer`, t);
    return B.useCallback(() => {
      let e = n.collectionRef.current;
      if (!e) return [];
      let t = Array.from(e.querySelectorAll(`[${d}]`));
      return Array.from(n.itemMap.values()).sort(
        (e, n) => t.indexOf(e.ref.current) - t.indexOf(n.ref.current),
      );
    }, [n.collectionRef, n.itemMap]);
  }
  return [{ Provider: o, Slot: l, ItemSlot: m }, h, r];
}
var ya = [` `, `Enter`, `ArrowUp`, `ArrowDown`],
  ba = [` `, `Enter`],
  xa = `Select`,
  [Sa, Ca, wa] = va(xa),
  [Ta, Ea] = p(xa, [wa, M]),
  Da = M(),
  [Oa, ka] = Ta(xa),
  [Aa, ja] = Ta(xa),
  Ma = `SelectProvider`;
function Na(e) {
  let {
      __scopeSelect: t,
      children: n,
      open: r,
      defaultOpen: i,
      onOpenChange: a,
      value: o,
      defaultValue: s,
      onValueChange: c,
      dir: l,
      name: u,
      autoComplete: d,
      disabled: f,
      required: p,
      form: m,
      internal_do_not_use_render: g,
    } = e,
    _ = Da(t),
    [v, y] = B.useState(null),
    [b, x] = B.useState(null),
    [S, C] = B.useState(!1),
    T = se(l),
    [E, ee] = h({ prop: r, defaultProp: i ?? !1, onChange: a, caller: xa }),
    [D, O] = h({ prop: o, defaultProp: s, onChange: c, caller: xa }),
    k = B.useRef(null),
    A = v ? !!m || !!v.closest(`form`) : !0,
    [j, M] = B.useState(new Set()),
    N = w(),
    P = Array.from(j)
      .map((e) => e.props.value)
      .join(`;`),
    F = B.useCallback((e) => {
      M((t) => new Set(t).add(e));
    }, []),
    I = B.useCallback((e) => {
      M((t) => {
        let n = new Set(t);
        return (n.delete(e), n);
      });
    }, []),
    L = {
      required: p,
      trigger: v,
      onTriggerChange: y,
      valueNode: b,
      onValueNodeChange: x,
      valueNodeHasChildren: S,
      onValueNodeHasChildrenChange: C,
      contentId: N,
      value: D,
      onValueChange: O,
      open: E,
      onOpenChange: ee,
      dir: T,
      triggerPointerDownPosRef: k,
      disabled: f,
      name: u,
      autoComplete: d,
      form: m,
      nativeOptions: j,
      nativeSelectKey: P,
      isFormControl: A,
    };
  return (0, V.jsx)(te, {
    ..._,
    children: (0, V.jsx)(Oa, {
      scope: t,
      ...L,
      children: (0, V.jsx)(Sa.Provider, {
        scope: t,
        children: (0, V.jsx)(Aa, {
          scope: t,
          onNativeOptionAdd: F,
          onNativeOptionRemove: I,
          children: No(g) ? g(L) : n,
        }),
      }),
    }),
  });
}
Na.displayName = Ma;
var Pa = (e) => {
  let { __scopeSelect: t, children: n, ...r } = e;
  return (0, V.jsx)(Na, {
    __scopeSelect: t,
    ...r,
    internal_do_not_use_render: ({ isFormControl: e }) =>
      (0, V.jsxs)(V.Fragment, { children: [n, e ? (0, V.jsx)(Mo, { __scopeSelect: t }) : null] }),
  });
};
Pa.displayName = xa;
var Fa = `SelectTrigger`,
  Ia = B.forwardRef((e, t) => {
    let { __scopeSelect: n, disabled: r = !1, ...i } = e,
      a = Da(n),
      o = ka(Fa, n),
      s = o.disabled || r,
      c = b(t, o.onTriggerChange),
      l = Ca(n),
      u = B.useRef(`touch`),
      [d, f, p] = Fo((e) => {
        let t = l().filter((e) => !e.disabled),
          n = Io(
            t,
            e,
            t.find((e) => e.value === o.value),
          );
        n !== void 0 && o.onValueChange(n.value);
      }),
      m = (e) => {
        (s || (o.onOpenChange(!0), p()),
          e &&
            (o.triggerPointerDownPosRef.current = {
              x: Math.round(e.pageX),
              y: Math.round(e.pageY),
            }));
      };
    return (0, V.jsx)(ce, {
      asChild: !0,
      ...a,
      children: (0, V.jsx)(S.button, {
        type: `button`,
        role: `combobox`,
        "aria-controls": o.open ? o.contentId : void 0,
        "aria-expanded": o.open,
        "aria-required": o.required,
        "aria-autocomplete": `none`,
        dir: o.dir,
        "data-state": o.open ? `open` : `closed`,
        disabled: s,
        "data-disabled": s ? `` : void 0,
        "data-placeholder": Po(o.value) ? `` : void 0,
        ...i,
        ref: c,
        onClick: R(i.onClick, (e) => {
          (e.currentTarget.focus(), u.current !== `mouse` && m(e));
        }),
        onPointerDown: R(i.onPointerDown, (e) => {
          u.current = e.pointerType;
          let t = e.target;
          (t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId),
            e.button === 0 &&
              e.ctrlKey === !1 &&
              e.pointerType === `mouse` &&
              (m(e), e.preventDefault()));
        }),
        onKeyDown: R(i.onKeyDown, (e) => {
          let t = d.current !== ``;
          (!(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && f(e.key),
            !(t && e.key === ` `) && ya.includes(e.key) && (m(), e.preventDefault()));
        }),
      }),
    });
  });
Ia.displayName = Fa;
var La = `SelectValue`,
  Ra = B.forwardRef((e, t) => {
    let { __scopeSelect: n, className: r, style: i, children: a, placeholder: o = ``, ...s } = e,
      c = ka(La, n),
      { onValueNodeHasChildrenChange: l } = c,
      u = a !== void 0,
      d = b(t, c.onValueNodeChange);
    z(() => {
      l(u);
    }, [l, u]);
    let f = Po(c.value);
    return (0, V.jsx)(S.span, {
      ...s,
      asChild: f ? !1 : s.asChild,
      ref: d,
      style: { pointerEvents: `none` },
      children: (0, V.jsx)(B.Fragment, { children: f ? o : a }, f ? `placeholder` : `value`),
    });
  });
Ra.displayName = La;
var za = `SelectIcon`,
  Ba = B.forwardRef((e, t) => {
    let { __scopeSelect: n, children: r, ...i } = e;
    return (0, V.jsx)(S.span, { "aria-hidden": !0, ...i, ref: t, children: r || `▼` });
  });
Ba.displayName = za;
var Va = `SelectPortal`,
  [Ha, Ua] = Ta(Va, { forceMount: void 0 }),
  Wa = (e) => {
    let { __scopeSelect: t, forceMount: n, ...r } = e;
    return (0, V.jsx)(Ha, {
      scope: e.__scopeSelect,
      forceMount: n,
      children: (0, V.jsx)(m, { asChild: !0, ...r }),
    });
  };
Wa.displayName = Va;
var Ga = `SelectContent`,
  Ka = B.forwardRef((e, t) => {
    let n = Ua(Ga, e.__scopeSelect),
      { forceMount: r = n.forceMount, ...i } = e,
      a = ka(Ga, e.__scopeSelect),
      [o, s] = B.useState();
    return (
      z(() => {
        s(new DocumentFragment());
      }, []),
      (0, V.jsx)(D, {
        present: r || a.open,
        children: ({ present: e }) =>
          e ? (0, V.jsx)(Qa, { ...i, ref: t }) : (0, V.jsx)(qa, { ...i, fragment: o }),
      })
    );
  });
Ka.displayName = Ga;
var qa = B.forwardRef((e, t) => {
  let { __scopeSelect: n, children: r, fragment: i } = e;
  return i
    ? _a.createPortal(
        (0, V.jsx)(Ja, {
          scope: n,
          children: (0, V.jsx)(Sa.Slot, {
            scope: n,
            children: (0, V.jsx)(`div`, { ref: t, children: r }),
          }),
        }),
        i,
      )
    : null;
});
qa.displayName = `SelectContentFragment`;
var $ = 10,
  [Ja, Ya] = Ta(Ga),
  Xa = `SelectContentImpl`,
  Za = le(`SelectContent.RemoveScroll`),
  Qa = B.forwardRef((e, t) => {
    let { __scopeSelect: n } = e,
      {
        position: r = `item-aligned`,
        onCloseAutoFocus: i,
        onEscapeKeyDown: a,
        onPointerDownOutside: o,
        side: s,
        sideOffset: c,
        align: l,
        alignOffset: u,
        arrowPadding: d,
        collisionBoundary: f,
        collisionPadding: p,
        sticky: m,
        hideWhenDetached: h,
        avoidCollisions: g,
        ..._
      } = e,
      v = ka(Ga, n),
      [y, x] = B.useState(null),
      [S, C] = B.useState(null),
      w = b(t, (e) => x(e)),
      [T, E] = B.useState(null),
      [ee, D] = B.useState(null),
      k = Ca(n),
      [A, j] = B.useState(!1),
      M = B.useRef(!1);
    (B.useEffect(() => {
      if (y) return ge(y);
    }, [y]),
      he());
    let N = B.useCallback(
        (e) => {
          let [t, ...n] = k().map((e) => e.ref.current),
            [r] = n.slice(-1),
            i = document.activeElement;
          for (let n of e)
            if (
              n === i ||
              (n?.scrollIntoView({ block: `nearest` }),
              n === t && S && (S.scrollTop = 0),
              n === r && S && (S.scrollTop = S.scrollHeight),
              n?.focus(),
              document.activeElement !== i)
            )
              return;
        },
        [k, S],
      ),
      F = B.useCallback(() => N([T, y]), [N, T, y]);
    B.useEffect(() => {
      A && F();
    }, [A, F]);
    let { onOpenChange: I, triggerPointerDownPosRef: L } = v;
    (B.useEffect(() => {
      if (y) {
        let e = { x: 0, y: 0 },
          t = (t) => {
            e = {
              x: Math.abs(Math.round(t.pageX) - (L.current?.x ?? 0)),
              y: Math.abs(Math.round(t.pageY) - (L.current?.y ?? 0)),
            };
          },
          n = (n) => {
            (e.x <= 10 && e.y <= 10 ? n.preventDefault() : n.composedPath().includes(y) || I(!1),
              document.removeEventListener(`pointermove`, t),
              (L.current = null));
          };
        return (
          L.current !== null &&
            (document.addEventListener(`pointermove`, t),
            document.addEventListener(`pointerup`, n, { capture: !0, once: !0 })),
          () => {
            (document.removeEventListener(`pointermove`, t),
              document.removeEventListener(`pointerup`, n, { capture: !0 }));
          }
        );
      }
    }, [y, I, L]),
      B.useEffect(() => {
        let e = () => I(!1);
        return (
          window.addEventListener(`blur`, e),
          window.addEventListener(`resize`, e),
          () => {
            (window.removeEventListener(`blur`, e), window.removeEventListener(`resize`, e));
          }
        );
      }, [I]));
    let [te, ne] = Fo((e) => {
        let t = k().filter((e) => !e.disabled),
          n = Io(
            t,
            e,
            t.find((e) => e.ref.current === document.activeElement),
          );
        n && setTimeout(() => n.ref.current?.focus());
      }),
      re = B.useCallback(
        (e, t, n) => {
          let r = !M.current && !n;
          ((v.value !== void 0 && v.value === t) || r) && (E(e), r && (M.current = !0));
        },
        [v.value],
      ),
      z = B.useCallback(() => y?.focus(), [y]),
      ie = B.useCallback(
        (e, t, n) => {
          let r = !M.current && !n;
          ((v.value !== void 0 && v.value === t) || r) && D(e);
        },
        [v.value],
      ),
      ae = r === `popper` ? no : eo,
      oe =
        ae === no
          ? {
              side: s,
              sideOffset: c,
              align: l,
              alignOffset: u,
              arrowPadding: d,
              collisionBoundary: f,
              collisionPadding: p,
              sticky: m,
              hideWhenDetached: h,
              avoidCollisions: g,
            }
          : {};
    return (0, V.jsx)(Ja, {
      scope: n,
      content: y,
      viewport: S,
      onViewportChange: C,
      itemRefCallback: re,
      selectedItem: T,
      onItemLeave: z,
      itemTextRefCallback: ie,
      focusSelectedItem: F,
      selectedItemText: ee,
      position: r,
      isPositioned: A,
      searchRef: te,
      children: (0, V.jsx)(P, {
        as: Za,
        allowPinchZoom: !0,
        children: (0, V.jsx)(me, {
          asChild: !0,
          trapped: v.open,
          onMountAutoFocus: (e) => {
            e.preventDefault();
          },
          onUnmountAutoFocus: R(i, (e) => {
            (v.trigger?.focus({ preventScroll: !0 }), e.preventDefault());
          }),
          children: (0, V.jsx)(O, {
            asChild: !0,
            disableOutsidePointerEvents: !0,
            onEscapeKeyDown: a,
            onPointerDownOutside: o,
            onFocusOutside: (e) => e.preventDefault(),
            onDismiss: () => v.onOpenChange(!1),
            children: (0, V.jsx)(ae, {
              role: `listbox`,
              id: v.contentId,
              "data-state": v.open ? `open` : `closed`,
              dir: v.dir,
              onContextMenu: (e) => e.preventDefault(),
              ..._,
              ...oe,
              onPlaced: () => j(!0),
              ref: w,
              style: { display: `flex`, flexDirection: `column`, outline: `none`, ..._.style },
              onKeyDown: R(_.onKeyDown, (e) => {
                let t = e.ctrlKey || e.altKey || e.metaKey;
                if (
                  (e.key === `Tab` && e.preventDefault(),
                  !t && e.key.length === 1 && ne(e.key),
                  [`ArrowUp`, `ArrowDown`, `Home`, `End`].includes(e.key))
                ) {
                  let t = k()
                    .filter((e) => !e.disabled)
                    .map((e) => e.ref.current);
                  if (
                    ([`ArrowUp`, `End`].includes(e.key) && (t = t.slice().reverse()),
                    [`ArrowUp`, `ArrowDown`].includes(e.key))
                  ) {
                    let n = e.target,
                      r = t.indexOf(n);
                    t = t.slice(r + 1);
                  }
                  (setTimeout(() => N(t)), e.preventDefault());
                }
              }),
            }),
          }),
        }),
      }),
    });
  });
Qa.displayName = Xa;
var $a = `SelectItemAlignedPosition`,
  eo = B.forwardRef((e, t) => {
    let { __scopeSelect: n, onPlaced: r, ...i } = e,
      a = ka(Ga, n),
      o = Ya(Ga, n),
      [s, c] = B.useState(null),
      [l, u] = B.useState(null),
      d = b(t, (e) => u(e)),
      f = Ca(n),
      p = B.useRef(!1),
      m = B.useRef(!0),
      { viewport: h, selectedItem: g, selectedItemText: _, focusSelectedItem: v } = o,
      y = B.useCallback(() => {
        if (a.trigger && a.valueNode && s && l && h && g && _) {
          let e = a.trigger.getBoundingClientRect(),
            t = l.getBoundingClientRect(),
            n = a.valueNode.getBoundingClientRect(),
            i = _.getBoundingClientRect();
          if (a.dir !== `rtl`) {
            let r = i.left - t.left,
              a = n.left - r,
              o = e.left - a,
              c = e.width + o,
              l = Math.max(c, t.width),
              u = window.innerWidth - $,
              d = N(a, [$, Math.max($, u - l)]);
            ((s.style.minWidth = c + `px`), (s.style.left = d + `px`));
          } else {
            let r = t.right - i.right,
              a = window.innerWidth - n.right - r,
              o = window.innerWidth - e.right - a,
              c = e.width + o,
              l = Math.max(c, t.width),
              u = window.innerWidth - $,
              d = N(a, [$, Math.max($, u - l)]);
            ((s.style.minWidth = c + `px`), (s.style.right = d + `px`));
          }
          let o = f(),
            c = window.innerHeight - $ * 2,
            u = h.scrollHeight,
            d = window.getComputedStyle(l),
            m = parseInt(d.borderTopWidth, 10),
            v = parseInt(d.paddingTop, 10),
            y = parseInt(d.borderBottomWidth, 10),
            b = parseInt(d.paddingBottom, 10),
            x = m + v + u + b + y,
            S = Math.min(g.offsetHeight * 5, x),
            C = window.getComputedStyle(h),
            w = parseInt(C.paddingTop, 10),
            T = parseInt(C.paddingBottom, 10),
            E = e.top + e.height / 2 - $,
            ee = c - E,
            D = g.offsetHeight / 2,
            O = g.offsetTop + D,
            k = m + v + O,
            A = x - k;
          if (k <= E) {
            let e = o.length > 0 && g === o[o.length - 1].ref.current;
            s.style.bottom = `0px`;
            let t = l.clientHeight - h.offsetTop - h.offsetHeight,
              n = k + Math.max(ee, D + (e ? T : 0) + t + y);
            s.style.height = n + `px`;
          } else {
            let e = o.length > 0 && g === o[0].ref.current;
            s.style.top = `0px`;
            let t = Math.max(E, m + h.offsetTop + (e ? w : 0) + D) + A;
            ((s.style.height = t + `px`), (h.scrollTop = k - E + h.offsetTop));
          }
          ((s.style.margin = `${$}px 0`),
            (s.style.minHeight = S + `px`),
            (s.style.maxHeight = c + `px`),
            r?.(),
            requestAnimationFrame(() => (p.current = !0)));
        }
      }, [f, a.trigger, a.valueNode, s, l, h, g, _, a.dir, r]);
    z(() => y(), [y]);
    let [x, C] = B.useState();
    return (
      z(() => {
        l && C(window.getComputedStyle(l).zIndex);
      }, [l]),
      (0, V.jsx)(ro, {
        scope: n,
        contentWrapper: s,
        shouldExpandOnScrollRef: p,
        onScrollButtonChange: B.useCallback(
          (e) => {
            e && m.current === !0 && (y(), v?.(), (m.current = !1));
          },
          [y, v],
        ),
        children: (0, V.jsx)(`div`, {
          ref: c,
          style: { display: `flex`, flexDirection: `column`, position: `fixed`, zIndex: x },
          children: (0, V.jsx)(S.div, {
            ...i,
            ref: d,
            style: { boxSizing: `border-box`, maxHeight: `100%`, ...i.style },
          }),
        }),
      })
    );
  });
eo.displayName = $a;
var to = `SelectPopperPosition`,
  no = B.forwardRef((e, t) => {
    let { __scopeSelect: n, align: r = `start`, collisionPadding: i = $, ...a } = e,
      o = Da(n);
    return (0, V.jsx)(ne, {
      ...o,
      ...a,
      ref: t,
      align: r,
      collisionPadding: i,
      style: {
        boxSizing: `border-box`,
        ...a.style,
        "--radix-select-content-transform-origin": `var(--radix-popper-transform-origin)`,
        "--radix-select-content-available-width": `var(--radix-popper-available-width)`,
        "--radix-select-content-available-height": `var(--radix-popper-available-height)`,
        "--radix-select-trigger-width": `var(--radix-popper-anchor-width)`,
        "--radix-select-trigger-height": `var(--radix-popper-anchor-height)`,
      },
    });
  });
no.displayName = to;
var [ro, io] = Ta(Ga, {}),
  ao = `SelectViewport`,
  oo = B.forwardRef((e, t) => {
    let { __scopeSelect: n, nonce: r, ...i } = e,
      a = Ya(ao, n),
      o = io(ao, n),
      s = b(t, a.onViewportChange),
      c = B.useRef(0);
    return (0, V.jsxs)(V.Fragment, {
      children: [
        (0, V.jsx)(`style`, {
          dangerouslySetInnerHTML: {
            __html: `[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}`,
          },
          nonce: r,
        }),
        (0, V.jsx)(Sa.Slot, {
          scope: n,
          children: (0, V.jsx)(S.div, {
            "data-radix-select-viewport": ``,
            role: `presentation`,
            ...i,
            ref: s,
            style: { position: `relative`, flex: 1, overflow: `hidden auto`, ...i.style },
            onScroll: R(i.onScroll, (e) => {
              let t = e.currentTarget,
                { contentWrapper: n, shouldExpandOnScrollRef: r } = o;
              if (r?.current && n) {
                let e = Math.abs(c.current - t.scrollTop);
                if (e > 0) {
                  let r = window.innerHeight - $ * 2,
                    i = parseFloat(n.style.minHeight),
                    a = parseFloat(n.style.height),
                    o = Math.max(i, a);
                  if (o < r) {
                    let i = o + e,
                      a = Math.min(r, i),
                      s = i - a;
                    ((n.style.height = a + `px`),
                      n.style.bottom === `0px` &&
                        ((t.scrollTop = s > 0 ? s : 0), (n.style.justifyContent = `flex-end`)));
                  }
                }
              }
              c.current = t.scrollTop;
            }),
          }),
        }),
      ],
    });
  });
oo.displayName = ao;
var so = `SelectGroup`,
  [co, lo] = Ta(so),
  uo = B.forwardRef((e, t) => {
    let { __scopeSelect: n, ...r } = e,
      i = w();
    return (0, V.jsx)(co, {
      scope: n,
      id: i,
      children: (0, V.jsx)(S.div, { role: `group`, "aria-labelledby": i, ...r, ref: t }),
    });
  });
uo.displayName = so;
var fo = `SelectLabel`,
  po = B.forwardRef((e, t) => {
    let { __scopeSelect: n, ...r } = e,
      i = lo(fo, n);
    return (0, V.jsx)(S.div, { id: i.id, ...r, ref: t });
  });
po.displayName = fo;
var mo = `SelectItem`,
  [ho, go] = Ta(mo),
  _o = B.forwardRef((e, t) => {
    let { __scopeSelect: n, value: r, disabled: i = !1, textValue: a, ...o } = e,
      s = ka(mo, n),
      c = Ya(mo, n),
      l = s.value === r,
      [u, d] = B.useState(a ?? ``),
      [f, p] = B.useState(!1),
      m = b(t, (e) => c.itemRefCallback?.(e, r, i)),
      h = w(),
      g = B.useRef(`touch`),
      _ = () => {
        i || (s.onValueChange(r), s.onOpenChange(!1));
      };
    return (0, V.jsx)(ho, {
      scope: n,
      value: r,
      disabled: i,
      textId: h,
      isSelected: l,
      onItemTextChange: B.useCallback((e) => {
        d((t) => t || (e?.textContent ?? ``).trim());
      }, []),
      children: (0, V.jsx)(Sa.ItemSlot, {
        scope: n,
        value: r,
        disabled: i,
        textValue: u,
        children: (0, V.jsx)(S.div, {
          role: `option`,
          "aria-labelledby": h,
          "data-highlighted": f ? `` : void 0,
          "aria-selected": l && f,
          "data-state": l ? `checked` : `unchecked`,
          "aria-disabled": i || void 0,
          "data-disabled": i ? `` : void 0,
          tabIndex: i ? void 0 : -1,
          ...o,
          ref: m,
          onFocus: R(o.onFocus, () => p(!0)),
          onBlur: R(o.onBlur, () => p(!1)),
          onClick: R(o.onClick, () => {
            g.current !== `mouse` && _();
          }),
          onPointerUp: R(o.onPointerUp, () => {
            g.current === `mouse` && _();
          }),
          onPointerDown: R(o.onPointerDown, (e) => {
            g.current = e.pointerType;
          }),
          onPointerMove: R(o.onPointerMove, (e) => {
            ((g.current = e.pointerType),
              i
                ? c.onItemLeave?.()
                : g.current === `mouse` && e.currentTarget.focus({ preventScroll: !0 }));
          }),
          onPointerLeave: R(o.onPointerLeave, (e) => {
            e.currentTarget === document.activeElement && c.onItemLeave?.();
          }),
          onKeyDown: R(o.onKeyDown, (e) => {
            (c.searchRef?.current !== `` && e.key === ` `) ||
              (ba.includes(e.key) && _(), e.key === ` ` && e.preventDefault());
          }),
        }),
      }),
    });
  });
_o.displayName = mo;
var vo = `SelectItemText`,
  yo = B.forwardRef((e, t) => {
    let { __scopeSelect: n, className: r, style: i, ...a } = e,
      o = ka(vo, n),
      s = Ya(vo, n),
      c = go(vo, n),
      l = ja(vo, n),
      [u, d] = B.useState(null),
      f = b(
        t,
        (e) => d(e),
        c.onItemTextChange,
        (e) => s.itemTextRefCallback?.(e, c.value, c.disabled),
      ),
      p = u?.textContent,
      m = B.useMemo(
        () => (0, V.jsx)(`option`, { value: c.value, disabled: c.disabled, children: p }, c.value),
        [c.disabled, c.value, p],
      ),
      { onNativeOptionAdd: h, onNativeOptionRemove: g } = l;
    return (
      z(() => (h(m), () => g(m)), [h, g, m]),
      (0, V.jsxs)(V.Fragment, {
        children: [
          (0, V.jsx)(S.span, { id: c.textId, ...a, ref: f }),
          c.isSelected && o.valueNode && !o.valueNodeHasChildren && !Po(o.value)
            ? _a.createPortal(a.children, o.valueNode)
            : null,
        ],
      })
    );
  });
yo.displayName = vo;
var bo = `SelectItemIndicator`,
  xo = B.forwardRef((e, t) => {
    let { __scopeSelect: n, ...r } = e;
    return go(bo, n).isSelected ? (0, V.jsx)(S.span, { "aria-hidden": !0, ...r, ref: t }) : null;
  });
xo.displayName = bo;
var So = `SelectScrollUpButton`,
  Co = B.forwardRef((e, t) => {
    let n = Ya(So, e.__scopeSelect),
      r = io(So, e.__scopeSelect),
      [i, a] = B.useState(!1),
      o = b(t, r.onScrollButtonChange);
    return (
      z(() => {
        if (n.viewport && n.isPositioned) {
          let e = function () {
              a(t.scrollTop > 0);
            },
            t = n.viewport;
          return (e(), t.addEventListener(`scroll`, e), () => t.removeEventListener(`scroll`, e));
        }
      }, [n.viewport, n.isPositioned]),
      i
        ? (0, V.jsx)(Eo, {
            ...e,
            ref: o,
            onAutoScroll: () => {
              let { viewport: e, selectedItem: t } = n;
              e && t && (e.scrollTop -= t.offsetHeight);
            },
          })
        : null
    );
  });
Co.displayName = So;
var wo = `SelectScrollDownButton`,
  To = B.forwardRef((e, t) => {
    let n = Ya(wo, e.__scopeSelect),
      r = io(wo, e.__scopeSelect),
      [i, a] = B.useState(!1),
      o = b(t, r.onScrollButtonChange);
    return (
      z(() => {
        if (n.viewport && n.isPositioned) {
          let e = function () {
              let e = t.scrollHeight - t.clientHeight;
              a(Math.ceil(t.scrollTop) < e);
            },
            t = n.viewport;
          return (e(), t.addEventListener(`scroll`, e), () => t.removeEventListener(`scroll`, e));
        }
      }, [n.viewport, n.isPositioned]),
      i
        ? (0, V.jsx)(Eo, {
            ...e,
            ref: o,
            onAutoScroll: () => {
              let { viewport: e, selectedItem: t } = n;
              e && t && (e.scrollTop += t.offsetHeight);
            },
          })
        : null
    );
  });
To.displayName = wo;
var Eo = B.forwardRef((e, t) => {
    let { __scopeSelect: n, onAutoScroll: r, ...i } = e,
      a = Ya(`SelectScrollButton`, n),
      o = B.useRef(null),
      s = Ca(n),
      c = B.useCallback(() => {
        o.current !== null && (window.clearInterval(o.current), (o.current = null));
      }, []);
    return (
      B.useEffect(() => () => c(), [c]),
      z(() => {
        s()
          .find((e) => e.ref.current === document.activeElement)
          ?.ref.current?.scrollIntoView({ block: `nearest` });
      }, [s]),
      (0, V.jsx)(S.div, {
        "aria-hidden": !0,
        ...i,
        ref: t,
        style: { flexShrink: 0, ...i.style },
        onPointerDown: R(i.onPointerDown, () => {
          o.current === null && (o.current = window.setInterval(r, 50));
        }),
        onPointerMove: R(i.onPointerMove, () => {
          (a.onItemLeave?.(), o.current === null && (o.current = window.setInterval(r, 50)));
        }),
        onPointerLeave: R(i.onPointerLeave, () => {
          c();
        }),
      })
    );
  }),
  Do = `SelectSeparator`,
  Oo = B.forwardRef((e, t) => {
    let { __scopeSelect: n, ...r } = e;
    return (0, V.jsx)(S.div, { "aria-hidden": !0, ...r, ref: t });
  });
Oo.displayName = Do;
var ko = `SelectArrow`,
  Ao = B.forwardRef((e, t) => {
    let { __scopeSelect: n, ...r } = e,
      i = Da(n);
    return Ya(ko, n).position === `popper` ? (0, V.jsx)(ae, { ...i, ...r, ref: t }) : null;
  });
Ao.displayName = ko;
var jo = `SelectBubbleInput`,
  Mo = B.forwardRef(({ __scopeSelect: e, ...t }, n) => {
    let r = ka(jo, e),
      {
        value: i,
        onValueChange: a,
        required: o,
        disabled: s,
        name: c,
        autoComplete: l,
        form: u,
      } = r,
      { nativeOptions: d, nativeSelectKey: f } = r,
      p = B.useRef(null),
      m = b(n, p),
      h = i ?? ``,
      g = xe(h),
      _ = Array.from(d).some((e) => (e.props.value ?? ``) === ``);
    return (
      B.useEffect(() => {
        let e = p.current;
        if (!e) return;
        let t = window.HTMLSelectElement.prototype,
          n = Object.getOwnPropertyDescriptor(t, `value`).set;
        if (g !== h && n) {
          let t = new Event(`change`, { bubbles: !0 });
          (n.call(e, h), e.dispatchEvent(t));
        }
      }, [g, h]),
      (0, V.jsxs)(
        S.select,
        {
          "aria-hidden": !0,
          required: o,
          tabIndex: -1,
          name: c,
          autoComplete: l,
          disabled: s,
          form: u,
          onChange: (e) => a(e.target.value),
          ...t,
          style: { ...L, ...t.style },
          ref: m,
          defaultValue: h,
          children: [Po(i) && !_ ? (0, V.jsx)(`option`, { value: `` }) : null, Array.from(d)],
        },
        f,
      )
    );
  });
Mo.displayName = jo;
function No(e) {
  return typeof e == `function`;
}
function Po(e) {
  return e === `` || e === void 0;
}
function Fo(e) {
  let t = g(e),
    n = B.useRef(``),
    r = B.useRef(0),
    i = B.useCallback(
      (e) => {
        let i = n.current + e;
        (t(i),
          (function e(t) {
            ((n.current = t),
              window.clearTimeout(r.current),
              t !== `` && (r.current = window.setTimeout(() => e(``), 1e3)));
          })(i));
      },
      [t],
    ),
    a = B.useCallback(() => {
      ((n.current = ``), window.clearTimeout(r.current));
    }, []);
  return (B.useEffect(() => () => window.clearTimeout(r.current), []), [n, i, a]);
}
function Io(e, t, n) {
  let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t,
    i = n ? e.indexOf(n) : -1,
    a = Lo(e, Math.max(i, 0));
  r.length === 1 && (a = a.filter((e) => e !== n));
  let o = a.find((e) => e.textValue.toLowerCase().startsWith(r.toLowerCase()));
  return o === n ? void 0 : o;
}
function Lo(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
var Ro = Pa,
  zo = Ra,
  Bo = B.forwardRef(({ className: e, children: t, ...n }, r) =>
    (0, V.jsxs)(Ia, {
      ref: r,
      className: y(
        `flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1`,
        e,
      ),
      ...n,
      children: [
        t,
        (0, V.jsx)(Ba, {
          asChild: !0,
          children: (0, V.jsx)(A, { className: `h-4 w-4 opacity-50` }),
        }),
      ],
    }),
  );
Bo.displayName = Ia.displayName;
var Vo = B.forwardRef(({ className: e, ...t }, n) =>
  (0, V.jsx)(Co, {
    ref: n,
    className: y(`flex cursor-default items-center justify-center py-1`, e),
    ...t,
    children: (0, V.jsx)(De, { className: `h-4 w-4` }),
  }),
);
Vo.displayName = Co.displayName;
var Ho = B.forwardRef(({ className: e, ...t }, n) =>
  (0, V.jsx)(To, {
    ref: n,
    className: y(`flex cursor-default items-center justify-center py-1`, e),
    ...t,
    children: (0, V.jsx)(A, { className: `h-4 w-4` }),
  }),
);
Ho.displayName = To.displayName;
var Uo = B.forwardRef(({ className: e, children: t, position: n = `popper`, ...r }, i) =>
  (0, V.jsx)(Wa, {
    children: (0, V.jsxs)(Ka, {
      ref: i,
      className: y(
        `relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)`,
        n === `popper` &&
          `data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1`,
        e,
      ),
      position: n,
      ...r,
      children: [
        (0, V.jsx)(Vo, {}),
        (0, V.jsx)(oo, {
          className: y(
            `p-1`,
            n === `popper` &&
              `h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]`,
          ),
          children: t,
        }),
        (0, V.jsx)(Ho, {}),
      ],
    }),
  }),
);
Uo.displayName = Ka.displayName;
var Wo = B.forwardRef(({ className: e, ...t }, n) =>
  (0, V.jsx)(po, { ref: n, className: y(`px-2 py-1.5 text-sm font-semibold`, e), ...t }),
);
Wo.displayName = po.displayName;
var Go = B.forwardRef(({ className: e, children: t, ...n }, r) =>
  (0, V.jsxs)(_o, {
    ref: r,
    className: y(
      `relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50`,
      e,
    ),
    ...n,
    children: [
      (0, V.jsx)(`span`, {
        className: `absolute right-2 flex h-3.5 w-3.5 items-center justify-center`,
        children: (0, V.jsx)(xo, { children: (0, V.jsx)(o, { className: `h-4 w-4` }) }),
      }),
      (0, V.jsx)(yo, { children: t }),
    ],
  }),
);
Go.displayName = _o.displayName;
var Ko = B.forwardRef(({ className: e, ...t }, n) =>
  (0, V.jsx)(Oo, { ref: n, className: y(`-mx-1 my-1 h-px bg-muted`, e), ...t }),
);
Ko.displayName = Oo.displayName;
var qo = `rovingFocusGroup.onEntryFocus`,
  Jo = { bubbles: !1, cancelable: !0 },
  Yo = `RovingFocusGroup`,
  [Xo, Zo, Qo] = va(Yo),
  [$o, es] = p(Yo, [Qo]),
  [ts, ns] = $o(Yo),
  rs = B.forwardRef((e, t) =>
    (0, V.jsx)(Xo.Provider, {
      scope: e.__scopeRovingFocusGroup,
      children: (0, V.jsx)(Xo.Slot, {
        scope: e.__scopeRovingFocusGroup,
        children: (0, V.jsx)(is, { ...e, ref: t }),
      }),
    }),
  );
rs.displayName = Yo;
var is = B.forwardRef((e, t) => {
    let {
        __scopeRovingFocusGroup: n,
        orientation: r,
        loop: i = !1,
        dir: a,
        currentTabStopId: o,
        defaultCurrentTabStopId: s,
        onCurrentTabStopIdChange: c,
        onEntryFocus: l,
        preventScrollOnEntryFocus: u = !1,
        ...d
      } = e,
      f = B.useRef(null),
      p = b(t, f),
      m = se(a),
      [_, v] = h({ prop: o, defaultProp: s ?? null, onChange: c, caller: Yo }),
      [y, x] = B.useState(!1),
      C = g(l),
      w = Zo(n),
      T = B.useRef(!1),
      [E, ee] = B.useState(0);
    return (
      B.useEffect(() => {
        let e = f.current;
        if (e) return (e.addEventListener(qo, C), () => e.removeEventListener(qo, C));
      }, [C]),
      (0, V.jsx)(ts, {
        scope: n,
        orientation: r,
        dir: m,
        loop: i,
        currentTabStopId: _,
        onItemFocus: B.useCallback((e) => v(e), [v]),
        onItemShiftTab: B.useCallback(() => x(!0), []),
        onFocusableItemAdd: B.useCallback(() => ee((e) => e + 1), []),
        onFocusableItemRemove: B.useCallback(() => ee((e) => e - 1), []),
        children: (0, V.jsx)(S.div, {
          tabIndex: y || E === 0 ? -1 : 0,
          "data-orientation": r,
          ...d,
          ref: p,
          style: { outline: `none`, ...e.style },
          onMouseDown: R(e.onMouseDown, () => {
            T.current = !0;
          }),
          onFocus: R(e.onFocus, (e) => {
            let t = !T.current;
            if (e.target === e.currentTarget && t && !y) {
              let t = new CustomEvent(qo, Jo);
              if ((e.currentTarget.dispatchEvent(t), !t.defaultPrevented)) {
                let e = w().filter((e) => e.focusable);
                us(
                  [e.find((e) => e.active), e.find((e) => e.id === _), ...e]
                    .filter(Boolean)
                    .map((e) => e.ref.current),
                  u,
                );
              }
            }
            T.current = !1;
          }),
          onBlur: R(e.onBlur, () => x(!1)),
        }),
      })
    );
  }),
  as = `RovingFocusGroupItem`,
  os = B.forwardRef((e, t) => {
    let {
        __scopeRovingFocusGroup: n,
        focusable: r = !0,
        active: i = !1,
        tabStopId: a,
        children: o,
        ...s
      } = e,
      c = w(),
      l = a || c,
      u = ns(as, n),
      d = u.currentTabStopId === l,
      f = Zo(n),
      { onFocusableItemAdd: p, onFocusableItemRemove: m, currentTabStopId: h } = u;
    return (
      B.useEffect(() => {
        if (r) return (p(), () => m());
      }, [r, p, m]),
      (0, V.jsx)(Xo.ItemSlot, {
        scope: n,
        id: l,
        focusable: r,
        active: i,
        children: (0, V.jsx)(S.span, {
          tabIndex: d ? 0 : -1,
          "data-orientation": u.orientation,
          ...s,
          ref: t,
          onMouseDown: R(e.onMouseDown, (e) => {
            r ? u.onItemFocus(l) : e.preventDefault();
          }),
          onFocus: R(e.onFocus, () => u.onItemFocus(l)),
          onKeyDown: R(e.onKeyDown, (e) => {
            if (e.key === `Tab` && e.shiftKey) {
              u.onItemShiftTab();
              return;
            }
            if (e.target !== e.currentTarget) return;
            let t = ls(e, u.orientation, u.dir);
            if (t !== void 0) {
              if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
              e.preventDefault();
              let n = f()
                .filter((e) => e.focusable)
                .map((e) => e.ref.current);
              if (t === `last`) n.reverse();
              else if (t === `prev` || t === `next`) {
                t === `prev` && n.reverse();
                let r = n.indexOf(e.currentTarget);
                n = u.loop ? ds(n, r + 1) : n.slice(r + 1);
              }
              setTimeout(() => us(n));
            }
          }),
          children: typeof o == `function` ? o({ isCurrentTabStop: d, hasTabStop: h != null }) : o,
        }),
      })
    );
  });
os.displayName = as;
var ss = {
  ArrowLeft: `prev`,
  ArrowUp: `prev`,
  ArrowRight: `next`,
  ArrowDown: `next`,
  PageUp: `first`,
  Home: `first`,
  PageDown: `last`,
  End: `last`,
};
function cs(e, t) {
  return t === `rtl`
    ? e === `ArrowLeft`
      ? `ArrowRight`
      : e === `ArrowRight`
        ? `ArrowLeft`
        : e
    : e;
}
function ls(e, t, n) {
  let r = cs(e.key, n);
  if (
    !(t === `vertical` && [`ArrowLeft`, `ArrowRight`].includes(r)) &&
    !(t === `horizontal` && [`ArrowUp`, `ArrowDown`].includes(r))
  )
    return ss[r];
}
function us(e, t = !1) {
  let n = document.activeElement;
  for (let r of e)
    if (r === n || (r.focus({ preventScroll: t }), document.activeElement !== n)) return;
}
function ds(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
var fs = rs,
  ps = os,
  ms = `Tabs`,
  [hs, gs] = p(ms, [es]),
  _s = es(),
  [vs, ys] = hs(ms),
  bs = B.forwardRef((e, t) => {
    let {
        __scopeTabs: n,
        value: r,
        onValueChange: i,
        defaultValue: a,
        orientation: o = `horizontal`,
        dir: s,
        activationMode: c = `automatic`,
        ...l
      } = e,
      u = se(s),
      [d, f] = h({ prop: r, onChange: i, defaultProp: a ?? ``, caller: ms });
    return (0, V.jsx)(vs, {
      scope: n,
      baseId: w(),
      value: d,
      onValueChange: f,
      orientation: o,
      dir: u,
      activationMode: c,
      children: (0, V.jsx)(S.div, { dir: u, "data-orientation": o, ...l, ref: t }),
    });
  });
bs.displayName = ms;
var xs = `TabsList`,
  Ss = B.forwardRef((e, t) => {
    let { __scopeTabs: n, loop: r = !0, ...i } = e,
      a = ys(xs, n),
      o = _s(n);
    return (0, V.jsx)(fs, {
      asChild: !0,
      ...o,
      orientation: a.orientation,
      dir: a.dir,
      loop: r,
      children: (0, V.jsx)(S.div, {
        role: `tablist`,
        "aria-orientation": a.orientation,
        ...i,
        ref: t,
      }),
    });
  });
Ss.displayName = xs;
var Cs = `TabsTrigger`,
  ws = B.forwardRef((e, t) => {
    let { __scopeTabs: n, value: r, disabled: i = !1, ...a } = e,
      o = ys(Cs, n),
      s = _s(n),
      c = Ds(o.baseId, r),
      l = Os(o.baseId, r),
      u = r === o.value;
    return (0, V.jsx)(ps, {
      asChild: !0,
      ...s,
      focusable: !i,
      active: u,
      children: (0, V.jsx)(S.button, {
        type: `button`,
        role: `tab`,
        "aria-selected": u,
        "aria-controls": l,
        "data-state": u ? `active` : `inactive`,
        "data-disabled": i ? `` : void 0,
        disabled: i,
        id: c,
        ...a,
        ref: t,
        onMouseDown: R(e.onMouseDown, (e) => {
          !i && e.button === 0 && e.ctrlKey === !1 ? o.onValueChange(r) : e.preventDefault();
        }),
        onKeyDown: R(e.onKeyDown, (e) => {
          [` `, `Enter`].includes(e.key) && o.onValueChange(r);
        }),
        onFocus: R(e.onFocus, () => {
          let e = o.activationMode !== `manual`;
          !u && !i && e && o.onValueChange(r);
        }),
      }),
    });
  });
ws.displayName = Cs;
var Ts = `TabsContent`,
  Es = B.forwardRef((e, t) => {
    let { __scopeTabs: n, value: r, forceMount: i, children: a, ...o } = e,
      s = ys(Ts, n),
      c = Ds(s.baseId, r),
      l = Os(s.baseId, r),
      u = r === s.value,
      d = B.useRef(u);
    return (
      B.useEffect(() => {
        let e = requestAnimationFrame(() => (d.current = !1));
        return () => cancelAnimationFrame(e);
      }, []),
      (0, V.jsx)(D, {
        present: i || u,
        children: ({ present: n }) =>
          (0, V.jsx)(S.div, {
            "data-state": u ? `active` : `inactive`,
            "data-orientation": s.orientation,
            role: `tabpanel`,
            "aria-labelledby": c,
            hidden: !n,
            id: l,
            tabIndex: 0,
            ...o,
            ref: t,
            style: { ...e.style, animationDuration: d.current ? `0s` : void 0 },
            children: n && a,
          }),
      })
    );
  });
Es.displayName = Ts;
function Ds(e, t) {
  return `${e}-trigger-${t}`;
}
function Os(e, t) {
  return `${e}-content-${t}`;
}
var ks = bs,
  As = Ss,
  js = ws,
  Ms = Es,
  Ns = ks,
  Ps = B.forwardRef(({ className: e, ...t }, n) =>
    (0, V.jsx)(As, {
      ref: n,
      className: y(
        `inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground`,
        e,
      ),
      ...t,
    }),
  );
Ps.displayName = As.displayName;
var Fs = B.forwardRef(({ className: e, ...t }, n) =>
  (0, V.jsx)(js, {
    ref: n,
    className: y(
      `inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow`,
      e,
    ),
    ...t,
  }),
);
Fs.displayName = js.displayName;
var Is = B.forwardRef(({ className: e, ...t }, n) =>
  (0, V.jsx)(Ms, {
    ref: n,
    className: y(
      `mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`,
      e,
    ),
    ...t,
  }),
);
Is.displayName = Ms.displayName;
function Ls() {
  let e = i(),
    [t, n] = (0, B.useState)(``),
    [r, o] = (0, B.useState)(null),
    [p, m] = (0, B.useState)(new Date()),
    [h, g] = (0, B.useState)(`breakfast`),
    [_, v] = (0, B.useState)(() => {
      let e = new Date();
      return (e.setDate(1), e);
    }),
    [b, x] = (0, B.useState)(!1),
    [S, w] = (0, B.useState)(!1),
    { data: E = [] } = a({
      queryKey: [`members`],
      queryFn: async () => {
        let { data: e, error: t } = await j
          .from(`members`)
          .select(`*`)
          .order(`created_at`, { ascending: !0 });
        if (t) throw t;
        return e;
      },
    }),
    D = (0, B.useMemo)(() => {
      let e = t.trim().toLowerCase();
      return e
        ? E.filter(
            (t) =>
              t.name.toLowerCase().includes(e) ||
              t.mobile.toLowerCase().includes(e) ||
              t.room_number.toLowerCase().includes(e) ||
              (t.member_code ?? ``).toLowerCase().includes(e),
          )
        : E;
    }, [E, t]);
  (0, B.useEffect)(() => {
    !r && D.length > 0 && o(D[0].id);
  }, [D, r]);
  let O = E.find((e) => e.id === r) ?? null,
    A = (0, B.useMemo)(() => ye(_), [_]),
    M = (0, B.useMemo)(() => {
      let e = new Date(_);
      return (e.setMonth(e.getMonth() + 1), e.setDate(0), ye(e));
    }, [_]),
    { data: N = [] } = a({
      queryKey: [`attendance`, r, A, M],
      enabled: !!r,
      queryFn: async () => {
        let { data: e, error: t } = await j
          .from(`attendance`)
          .select(`*`)
          .eq(`member_id`, r)
          .gte(`date`, A)
          .lte(`date`, M)
          .order(`date`, { ascending: !0 });
        if (t) throw t;
        return e;
      },
    }),
    { data: P = [] } = a({
      queryKey: [`attendance-all`, r],
      enabled: !!r,
      queryFn: async () => {
        let { data: e, error: t } = await j.from(`attendance`).select(`*`).eq(`member_id`, r);
        if (t) throw t;
        return e;
      },
    }),
    F = (0, B.useMemo)(() => {
      let e = P.filter((e) => e.breakfast_status === `present`).length,
        t = P.filter((e) => e.lunch_status === `present`).length,
        n = P.filter((e) => e.dinner_status === `present`).length,
        r = e + t + n,
        i = P.reduce((e, t) => {
          if (!O) return e;
          let n = O.meal_plan,
            r = [`breakfast`, `breakfast_lunch`, `breakfast_dinner`, `all`].includes(n),
            i = [`lunch`, `both`, `breakfast_lunch`, `all`].includes(n),
            a = [`dinner`, `both`, `breakfast_dinner`, `all`].includes(n),
            o = +!!r + +!!i + +!!a;
          return (
            e +
            ((r && t.breakfast_status !== `not_marked` ? 1 : 0) +
              (i && t.lunch_status !== `not_marked` ? 1 : 0) +
              (a && t.dinner_status !== `not_marked` ? 1 : 0) >
            0
              ? o
              : 0)
          );
        }, 0),
        a = P.reduce((e, t) => {
          if (!O) return e;
          let n = O.meal_plan,
            r = [`breakfast`, `breakfast_lunch`, `breakfast_dinner`, `all`].includes(n),
            i = [`lunch`, `both`, `breakfast_lunch`, `all`].includes(n),
            a = [`dinner`, `both`, `breakfast_dinner`, `all`].includes(n);
          return (
            e +
            (r && t.breakfast_status === `present` ? 1 : 0) +
            (i && t.lunch_status === `present` ? 1 : 0) +
            (a && t.dinner_status === `present` ? 1 : 0)
          );
        }, 0);
      return {
        breakfastDays: e,
        lunchDays: t,
        dinnerDays: n,
        total: r,
        pct: i > 0 ? Math.round((a / i) * 100) : 0,
      };
    }, [P, O]),
    I = (0, B.useMemo)(() => {
      let e = [],
        t = new Date(_);
      t.setDate(1);
      let n = t.getMonth();
      for (; t.getMonth() === n; ) {
        let n = ye(t);
        (e.push({ date: new Date(t), iso: n, record: N.find((e) => e.date === n) }),
          t.setDate(t.getDate() + 1));
      }
      return e;
    }, [_, N]),
    L = s({
      mutationFn: async (e) => {
        let t = {
            member_id: e.memberId,
            date: e.date,
            updated_at: new Date().toISOString(),
            ...(e.field === `breakfast_status`
              ? { breakfast_status: e.value }
              : e.field === `lunch_status`
                ? { lunch_status: e.value }
                : { dinner_status: e.value }),
          },
          { error: n } = await j.from(`attendance`).upsert(t, { onConflict: `member_id,date` });
        if (n) throw n;
      },
      onSuccess: () => {
        (e.invalidateQueries({ queryKey: [`attendance`] }),
          e.invalidateQueries({ queryKey: [`attendance-all`] }));
      },
      onError: (e) => fe.error(e.message),
    }),
    te = s({
      mutationFn: async () => {
        let e = ye(p),
          t = E.map((t) => ({
            member_id: t.id,
            date: e,
            breakfast_status: [`breakfast`, `breakfast_lunch`, `breakfast_dinner`, `all`].includes(
              t.meal_plan,
            )
              ? `present`
              : `not_marked`,
            lunch_status: [`lunch`, `both`, `breakfast_lunch`, `all`].includes(t.meal_plan)
              ? `present`
              : `not_marked`,
            dinner_status: [`dinner`, `both`, `breakfast_dinner`, `all`].includes(t.meal_plan)
              ? `present`
              : `not_marked`,
            updated_at: new Date().toISOString(),
          })),
          { error: n } = await j.from(`attendance`).upsert(t, { onConflict: `member_id,date` });
        if (n) throw n;
      },
      onSuccess: () => {
        (fe.success(`All members marked present for today`),
          e.invalidateQueries({ queryKey: [`attendance`] }),
          e.invalidateQueries({ queryKey: [`attendance-all`] }));
      },
      onError: (e) => fe.error(e.message),
    });
  return (0, V.jsxs)(`div`, {
    className: `flex h-[calc(100vh-0px)] min-h-screen flex-col`,
    children: [
      (0, V.jsxs)(`header`, {
        className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-card px-4 py-4 sm:px-6 lg:flex lg:flex-wrap`,
        children: [
          (0, V.jsxs)(`div`, {
            className: `min-w-0`,
            children: [
              (0, V.jsx)(`h1`, {
                className: `truncate text-2xl font-bold tracking-tight`,
                children: `Members`,
              }),
              (0, V.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: `Manage members and their attendance`,
              }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            className: `flex flex-wrap items-center gap-2 lg:ml-auto`,
            children: [
              (0, V.jsxs)(lt, {
                children: [
                  (0, V.jsx)(ut, {
                    asChild: !0,
                    children: (0, V.jsxs)(T, {
                      variant: `outline`,
                      className: `gap-2`,
                      children: [
                        (0, V.jsx)(Ce, { className: `h-4 w-4` }),
                        p.toLocaleDateString(`en-GB`, {
                          day: `2-digit`,
                          month: `short`,
                          year: `numeric`,
                        }),
                        (0, V.jsx)(Ee, { className: `h-3.5 w-3.5 opacity-60` }),
                      ],
                    }),
                  }),
                  (0, V.jsx)(dt, {
                    className: `w-auto p-0`,
                    align: `end`,
                    children: (0, V.jsx)(ha, {
                      mode: `single`,
                      selected: p,
                      onSelect: (e) => e && m(e),
                    }),
                  }),
                ],
              }),
              (0, V.jsx)(Ns, {
                value: h,
                onValueChange: (e) => g(e),
                children: (0, V.jsxs)(Ps, {
                  className: `bg-muted`,
                  children: [
                    (0, V.jsxs)(Fs, {
                      value: `breakfast`,
                      className: `gap-1.5 data-[state=active]:text-[oklch(var(--breakfast))]`,
                      children: [(0, V.jsx)(u, { className: `h-4 w-4` }), `Breakfast`],
                    }),
                    (0, V.jsxs)(Fs, {
                      value: `lunch`,
                      className: `gap-1.5 data-[state=active]:text-[oklch(var(--lunch))]`,
                      children: [(0, V.jsx)(d, { className: `h-4 w-4` }), `Lunch`],
                    }),
                    (0, V.jsxs)(Fs, {
                      value: `dinner`,
                      className: `gap-1.5 data-[state=active]:text-[oklch(var(--dinner))]`,
                      children: [(0, V.jsx)(l, { className: `h-4 w-4` }), `Dinner`],
                    }),
                  ],
                }),
              }),
              (0, V.jsxs)(T, {
                onClick: () => te.mutate(),
                disabled: te.isPending,
                className: `gap-2 bg-success text-success-foreground hover:bg-success/90`,
                children: [(0, V.jsx)(we, { className: `h-4 w-4` }), ` Mark All Present`],
              }),
              (0, V.jsx)(T, {
                variant: `outline`,
                size: `icon`,
                children: (0, V.jsx)(Oe, { className: `h-4 w-4` }),
              }),
            ],
          }),
        ],
      }),
      (0, V.jsxs)(`div`, {
        className: `grid flex-1 min-h-0 grid-cols-1 gap-4 p-4 sm:p-6 lg:grid-cols-[380px_minmax(0,1fr)]`,
        children: [
          (0, V.jsxs)(`section`, {
            className: `flex min-h-0 flex-col rounded-2xl border border-border bg-card p-4 shadow-sm`,
            children: [
              (0, V.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [
                  (0, V.jsxs)(`div`, {
                    className: `relative flex-1`,
                    children: [
                      (0, V.jsx)(c, {
                        className: `pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`,
                      }),
                      (0, V.jsx)(C, {
                        value: t,
                        onChange: (e) => n(e.target.value),
                        placeholder: `Search by name, mobile or room no...`,
                        className: `h-10 pl-9`,
                      }),
                    ],
                  }),
                  (0, V.jsx)(T, {
                    variant: `outline`,
                    size: `icon`,
                    children: (0, V.jsx)(ke, { className: `h-4 w-4` }),
                  }),
                  (0, V.jsxs)(T, {
                    onClick: () => x(!0),
                    className: `gap-1.5`,
                    children: [(0, V.jsx)(Me, { className: `h-4 w-4` }), `Add`],
                  }),
                ],
              }),
              (0, V.jsxs)(`div`, {
                className: `mt-3 text-xs font-medium text-muted-foreground`,
                children: [
                  `Total Members: `,
                  (0, V.jsx)(`span`, { className: `text-foreground`, children: E.length }),
                ],
              }),
              (0, V.jsx)(re, {
                className: `mt-3 -mx-2 flex-1 px-2`,
                children: (0, V.jsxs)(`ul`, {
                  className: `flex flex-col gap-2 pb-2`,
                  children: [
                    D.map((e) => {
                      let t = e.id === r;
                      return (0, V.jsx)(
                        `li`,
                        {
                          children: (0, V.jsxs)(`button`, {
                            onClick: () => o(e.id),
                            className: y(
                              `grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-transparent p-3 text-left transition-all`,
                              t ? `border-primary/40 bg-accent shadow-sm` : `hover:bg-muted/60`,
                            ),
                            children: [
                              (0, V.jsx)(oe, {
                                className: `h-10 w-10 shrink-0`,
                                children: (0, V.jsx)(ue, {
                                  className: y(`text-xs font-semibold`, be(e.id)),
                                  children: _e(e.name),
                                }),
                              }),
                              (0, V.jsxs)(`div`, {
                                className: `min-w-0`,
                                children: [
                                  (0, V.jsx)(`div`, {
                                    className: `truncate text-sm font-semibold`,
                                    children: e.name,
                                  }),
                                  (0, V.jsxs)(`div`, {
                                    className: `truncate text-xs text-muted-foreground`,
                                    children: [
                                      e.mobile,
                                      ` `,
                                      (0, V.jsx)(`span`, {
                                        className: `mx-1.5 opacity-50`,
                                        children: `•`,
                                      }),
                                      ` `,
                                      e.room_number,
                                    ],
                                  }),
                                ],
                              }),
                              (0, V.jsx)(Ee, {
                                className: y(
                                  `h-4 w-4 shrink-0 transition-colors`,
                                  t ? `text-primary` : `text-muted-foreground/40`,
                                ),
                              }),
                            ],
                          }),
                        },
                        e.id,
                      );
                    }),
                    D.length === 0 &&
                      (0, V.jsx)(`li`, {
                        className: `px-2 py-8 text-center text-sm text-muted-foreground`,
                        children: `No members found.`,
                      }),
                  ],
                }),
              }),
            ],
          }),
          (0, V.jsxs)(`section`, {
            className: `relative flex min-h-0 flex-col rounded-2xl border border-border bg-[var(--notebook)] shadow-sm pl-8`,
            children: [
              (0, V.jsx)(`div`, {
                className: `notebook-rings absolute inset-y-0 left-0 w-8 z-20 pointer-events-none`,
              }),
              O
                ? (0, V.jsxs)(V.Fragment, {
                    children: [
                      (0, V.jsxs)(`div`, {
                        className: `grid grid-cols-1 gap-4 border-b border-border p-5 lg:grid-cols-[minmax(0,1fr)_auto]`,
                        children: [
                          (0, V.jsxs)(`div`, {
                            className: `flex min-w-0 items-start gap-4`,
                            children: [
                              (0, V.jsx)(oe, {
                                className: `h-14 w-14 shrink-0`,
                                children: (0, V.jsx)(ue, {
                                  className: y(`text-base font-bold`, be(O.id)),
                                  children: _e(O.name),
                                }),
                              }),
                              (0, V.jsxs)(`div`, {
                                className: `min-w-0`,
                                children: [
                                  (0, V.jsx)(`div`, {
                                    className: `truncate text-xl font-bold`,
                                    children: O.name,
                                  }),
                                  (0, V.jsxs)(`div`, {
                                    className: `mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground`,
                                    children: [
                                      (0, V.jsxs)(`span`, {
                                        className: `inline-flex items-center gap-1.5`,
                                        children: [
                                          (0, V.jsx)(je, { className: `h-3.5 w-3.5` }),
                                          O.mobile,
                                        ],
                                      }),
                                      (0, V.jsxs)(`span`, {
                                        children: [`Room No. `, O.room_number],
                                      }),
                                    ],
                                  }),
                                  (0, V.jsxs)(`div`, {
                                    className: `mt-0.5 text-xs text-muted-foreground`,
                                    children: [
                                      `Member Since: `,
                                      new Date(O.join_date).toLocaleDateString(`en-GB`, {
                                        day: `2-digit`,
                                        month: `short`,
                                        year: `numeric`,
                                      }),
                                      (0, V.jsxs)(`span`, {
                                        className: `ml-2 inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-foreground`,
                                        children: [
                                          (0, V.jsx)(ee, { className: `h-3 w-3` }),
                                          ` `,
                                          O.meal_plan,
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, V.jsxs)(`div`, {
                            className: `grid grid-cols-2 gap-2 sm:grid-cols-5`,
                            children: [
                              (0, V.jsx)(Rs, {
                                label: `Breakfast`,
                                value: F.breakfastDays,
                                accent: `text-[oklch(var(--breakfast))]`,
                                bg: `bg-yellow-50`,
                              }),
                              (0, V.jsx)(Rs, {
                                label: `Lunch`,
                                value: F.lunchDays,
                                accent: `text-[oklch(var(--lunch))]`,
                                bg: `bg-orange-50`,
                              }),
                              (0, V.jsx)(Rs, {
                                label: `Dinner`,
                                value: F.dinnerDays,
                                accent: `text-[oklch(var(--dinner))]`,
                                bg: `bg-blue-50`,
                              }),
                              (0, V.jsx)(Rs, {
                                label: `Total Meals`,
                                value: F.total,
                                accent: `text-emerald-700`,
                                bg: `bg-emerald-50`,
                              }),
                              (0, V.jsx)(Rs, {
                                label: `Attendance`,
                                value: `${F.pct}%`,
                                accent: `text-amber-700`,
                                bg: `bg-amber-50`,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, V.jsxs)(`div`, {
                        className: `flex items-center justify-between border-b border-border px-5 py-3`,
                        children: [
                          (0, V.jsx)(T, {
                            variant: `ghost`,
                            size: `icon`,
                            onClick: () => {
                              let e = new Date(_);
                              (e.setMonth(e.getMonth() - 1), v(e));
                            },
                            children: (0, V.jsx)(Te, { className: `h-4 w-4` }),
                          }),
                          (0, V.jsx)(`div`, {
                            className: `text-sm font-semibold`,
                            children: _.toLocaleDateString(`en-US`, {
                              month: `long`,
                              year: `numeric`,
                            }),
                          }),
                          (0, V.jsx)(T, {
                            variant: `ghost`,
                            size: `icon`,
                            onClick: () => {
                              let e = new Date(_);
                              (e.setMonth(e.getMonth() + 1), v(e));
                            },
                            children: (0, V.jsx)(Ee, { className: `h-4 w-4` }),
                          }),
                        ],
                      }),
                      (0, V.jsx)(`div`, {
                        className: `relative min-h-0 flex-1 overflow-hidden`,
                        children: (0, V.jsx)(re, {
                          className: `h-full`,
                          children: (0, V.jsxs)(`div`, {
                            className: `notebook-paper pl-4 pr-4 pb-6`,
                            children: [
                              (0, V.jsxs)(`div`, {
                                className: `sticky top-0 z-10 grid grid-cols-[120px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)] border-b border-border bg-card/95 py-2.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground backdrop-blur`,
                                children: [
                                  (0, V.jsx)(`div`, { children: `Date` }),
                                  (0, V.jsxs)(`div`, {
                                    className: `inline-flex items-center gap-1.5 text-[oklch(var(--breakfast))]`,
                                    children: [
                                      (0, V.jsx)(u, { className: `h-3.5 w-3.5` }),
                                      `Breakfast`,
                                    ],
                                  }),
                                  (0, V.jsxs)(`div`, {
                                    className: `inline-flex items-center gap-1.5 text-[oklch(var(--lunch))]`,
                                    children: [
                                      (0, V.jsx)(d, { className: `h-3.5 w-3.5` }),
                                      `Lunch`,
                                    ],
                                  }),
                                  (0, V.jsxs)(`div`, {
                                    className: `inline-flex items-center gap-1.5 text-[oklch(var(--dinner))]`,
                                    children: [
                                      (0, V.jsx)(l, { className: `h-3.5 w-3.5` }),
                                      `Dinner`,
                                    ],
                                  }),
                                  (0, V.jsx)(`div`, { children: `Remarks` }),
                                ],
                              }),
                              I.map((e) => {
                                let t = e.date.getDay() === 0,
                                  n = [
                                    `breakfast`,
                                    `breakfast_lunch`,
                                    `breakfast_dinner`,
                                    `all`,
                                  ].includes(O.meal_plan),
                                  r = [`lunch`, `both`, `breakfast_lunch`, `all`].includes(
                                    O.meal_plan,
                                  ),
                                  i = [`dinner`, `both`, `breakfast_dinner`, `all`].includes(
                                    O.meal_plan,
                                  );
                                return (0, V.jsxs)(
                                  `div`,
                                  {
                                    className: `grid grid-cols-[120px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)] items-center border-b border-[oklch(var(--notebook-line))] py-2 text-sm`,
                                    children: [
                                      (0, V.jsxs)(`div`, {
                                        className: y(`font-medium`, t && `text-muted-foreground`),
                                        children: [
                                          e.date.toLocaleDateString(`en-GB`, {
                                            day: `2-digit`,
                                            month: `short`,
                                          }),
                                          `, `,
                                          e.date.toLocaleDateString(`en-US`, { weekday: `short` }),
                                        ],
                                      }),
                                      (0, V.jsx)(Bs, {
                                        status: n
                                          ? (e.record?.breakfast_status ?? `not_marked`)
                                          : `not_marked`,
                                        disabled: !n,
                                        onChange: (t) =>
                                          L.mutate({
                                            memberId: O.id,
                                            date: e.iso,
                                            field: `breakfast_status`,
                                            value: t,
                                          }),
                                        weeklyOff: t && !n,
                                      }),
                                      (0, V.jsx)(Bs, {
                                        status: r
                                          ? (e.record?.lunch_status ?? `not_marked`)
                                          : `not_marked`,
                                        disabled: !r,
                                        onChange: (t) =>
                                          L.mutate({
                                            memberId: O.id,
                                            date: e.iso,
                                            field: `lunch_status`,
                                            value: t,
                                          }),
                                        weeklyOff: t && !r,
                                      }),
                                      (0, V.jsx)(Bs, {
                                        status: i
                                          ? (e.record?.dinner_status ?? `not_marked`)
                                          : `not_marked`,
                                        disabled: !i,
                                        onChange: (t) =>
                                          L.mutate({
                                            memberId: O.id,
                                            date: e.iso,
                                            field: `dinner_status`,
                                            value: t,
                                          }),
                                        weeklyOff: t && !i,
                                      }),
                                      (0, V.jsx)(`div`, {
                                        className: `truncate text-xs text-muted-foreground`,
                                        children:
                                          t && !e.record
                                            ? `Weekly Off`
                                            : (e.record?.remarks ?? `—`),
                                      }),
                                    ],
                                  },
                                  e.iso,
                                );
                              }),
                            ],
                          }),
                        }),
                      }),
                      (0, V.jsxs)(`div`, {
                        className: `grid grid-cols-1 items-center gap-3 border-t border-border p-4 lg:grid-cols-[minmax(0,1fr)_auto]`,
                        children: [
                          (0, V.jsxs)(`div`, {
                            className: `flex flex-wrap items-center gap-4 text-xs text-muted-foreground`,
                            children: [
                              (0, V.jsx)(zs, { color: `bg-success`, label: `Present` }),
                              (0, V.jsx)(zs, { color: `bg-destructive`, label: `Absent` }),
                              (0, V.jsx)(zs, {
                                color: `bg-muted-foreground/30`,
                                label: `Not Applicable`,
                              }),
                            ],
                          }),
                          (0, V.jsxs)(`div`, {
                            className: `flex flex-wrap items-center gap-2`,
                            children: [
                              (0, V.jsxs)(T, {
                                variant: `outline`,
                                className: `gap-2`,
                                onClick: () => w(!0),
                                children: [
                                  (0, V.jsx)(k, { className: `h-4 w-4` }),
                                  ` View Monthly Summary`,
                                ],
                              }),
                              (0, V.jsxs)(T, {
                                variant: `outline`,
                                className: `gap-2`,
                                onClick: () => {
                                  if (!O) return;
                                  let e = [
                                    [`Date`, `Day`, `Breakfast`, `Lunch`, `Dinner`, `Remarks`],
                                  ];
                                  (I.forEach((t) => {
                                    e.push([
                                      t.date.toLocaleDateString(`en-GB`),
                                      t.date.toLocaleDateString(`en-US`, { weekday: `short` }),
                                      t.record?.breakfast_status ?? `not_marked`,
                                      t.record?.lunch_status ?? `not_marked`,
                                      t.record?.dinner_status ?? `not_marked`,
                                      t.record?.remarks ?? ``,
                                    ]);
                                  }),
                                    ve(`${O.name}-${A}.csv`, e));
                                },
                                children: [(0, V.jsx)(f, { className: `h-4 w-4` }), ` Export CSV`],
                              }),
                              (0, V.jsxs)(T, {
                                variant: `outline`,
                                className: `gap-2`,
                                onClick: () => {
                                  O && window.print();
                                },
                                children: [(0, V.jsx)(f, { className: `h-4 w-4` }), ` Export PDF`],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  })
                : (0, V.jsx)(`div`, {
                    className: `grid flex-1 place-items-center text-sm text-muted-foreground`,
                    children: `Select a member`,
                  }),
            ],
          }),
        ],
      }),
      (0, V.jsx)(Vs, {
        open: b,
        onOpenChange: x,
        onCreated: () => e.invalidateQueries({ queryKey: [`members`] }),
      }),
      (0, V.jsx)(Hs, { open: S, onOpenChange: w, member: O, rows: I, stats: F }),
    ],
  });
}
function Rs({ label: e, value: t, accent: n, bg: r }) {
  return (0, V.jsxs)(`div`, {
    className: y(`rounded-xl border border-border px-3 py-2 text-center`, r),
    children: [
      (0, V.jsx)(`div`, { className: y(`text-2xl font-bold leading-tight`, n), children: t }),
      (0, V.jsx)(`div`, {
        className: `text-[11px] font-medium uppercase tracking-wide text-muted-foreground`,
        children: e,
      }),
    ],
  });
}
function zs({ color: e, label: t }) {
  return (0, V.jsxs)(`span`, {
    className: `inline-flex items-center gap-1.5`,
    children: [(0, V.jsx)(`span`, { className: y(`inline-block h-2.5 w-2.5 rounded-full`, e) }), t],
  });
}
function Bs({ status: e, disabled: t, weeklyOff: n, onChange: r }) {
  if (t)
    return (0, V.jsx)(`div`, {
      className: `text-xs text-muted-foreground`,
      children: n ? `—` : `N/A`,
    });
  let i = e === `not_marked` ? `present` : e === `present` ? `absent` : `not_marked`;
  return (0, V.jsxs)(`button`, {
    onClick: () => r(i),
    className: y(
      `inline-flex w-fit items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-all`,
      e === `present` && `border-success/30 bg-success/10 text-success`,
      e === `absent` && `border-destructive/30 bg-destructive/10 text-destructive`,
      e === `not_marked` &&
        `border-dashed border-muted-foreground/30 bg-transparent text-muted-foreground hover:bg-muted`,
    ),
    children: [
      e === `present` &&
        (0, V.jsxs)(V.Fragment, {
          children: [(0, V.jsx)(o, { className: `h-3.5 w-3.5` }), `Present`],
        }),
      e === `absent` &&
        (0, V.jsxs)(V.Fragment, {
          children: [(0, V.jsx)(x, { className: `h-3.5 w-3.5` }), `Absent`],
        }),
      e === `not_marked` &&
        (0, V.jsxs)(V.Fragment, {
          children: [(0, V.jsx)(Ae, { className: `h-3.5 w-3.5` }), `Mark`],
        }),
    ],
  });
}
function Vs({ open: e, onOpenChange: t, onCreated: n }) {
  let [r, i] = (0, B.useState)({ name: ``, mobile: ``, room_number: ``, meal_plan: `both` }),
    [a, o] = (0, B.useState)(!1);
  return (0, V.jsx)(de, {
    open: e,
    onOpenChange: t,
    children: (0, V.jsxs)(F, {
      children: [
        (0, V.jsx)(pe, { children: (0, V.jsx)(I, { children: `Add Member` }) }),
        (0, V.jsxs)(`div`, {
          className: `grid gap-4 py-2`,
          children: [
            (0, V.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [
                (0, V.jsx)(Se, { children: `Name` }),
                (0, V.jsx)(C, {
                  value: r.name,
                  onChange: (e) => i({ ...r, name: e.target.value }),
                }),
              ],
            }),
            (0, V.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [
                (0, V.jsxs)(`div`, {
                  className: `grid gap-2`,
                  children: [
                    (0, V.jsx)(Se, { children: `Mobile` }),
                    (0, V.jsx)(C, {
                      value: r.mobile,
                      onChange: (e) => i({ ...r, mobile: e.target.value }),
                    }),
                  ],
                }),
                (0, V.jsxs)(`div`, {
                  className: `grid gap-2`,
                  children: [
                    (0, V.jsx)(Se, { children: `Room No.` }),
                    (0, V.jsx)(C, {
                      value: r.room_number,
                      onChange: (e) => i({ ...r, room_number: e.target.value }),
                    }),
                  ],
                }),
              ],
            }),
            (0, V.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [
                (0, V.jsx)(Se, { children: `Meal Plan` }),
                (0, V.jsxs)(Ro, {
                  value: r.meal_plan,
                  onValueChange: (e) => i({ ...r, meal_plan: e }),
                  children: [
                    (0, V.jsx)(Bo, { children: (0, V.jsx)(zo, {}) }),
                    (0, V.jsxs)(Uo, {
                      children: [
                        (0, V.jsx)(Go, { value: `breakfast`, children: `Breakfast only` }),
                        (0, V.jsx)(Go, { value: `lunch`, children: `Lunch only` }),
                        (0, V.jsx)(Go, { value: `dinner`, children: `Dinner only` }),
                        (0, V.jsx)(Go, { value: `both`, children: `Both (Lunch & Dinner)` }),
                        (0, V.jsx)(Go, { value: `breakfast_lunch`, children: `Breakfast & Lunch` }),
                        (0, V.jsx)(Go, {
                          value: `breakfast_dinner`,
                          children: `Breakfast & Dinner`,
                        }),
                        (0, V.jsx)(Go, {
                          value: `all`,
                          children: `All (Breakfast, Lunch & Dinner)`,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, V.jsxs)(ie, {
          children: [
            (0, V.jsx)(T, { variant: `outline`, onClick: () => t(!1), children: `Cancel` }),
            (0, V.jsx)(T, {
              onClick: async () => {
                if (!r.name || !r.mobile || !r.room_number) {
                  fe.error(`All fields required`);
                  return;
                }
                o(!0);
                let { error: e } = await j
                  .from(`members`)
                  .insert({
                    name: r.name,
                    mobile: r.mobile,
                    room_number: r.room_number,
                    meal_plan: r.meal_plan,
                  });
                if ((o(!1), e)) return fe.error(e.message);
                (fe.success(`Member added`),
                  i({ name: ``, mobile: ``, room_number: ``, meal_plan: `both` }),
                  n(),
                  t(!1));
              },
              disabled: a,
              children: a ? `Saving...` : `Add Member`,
            }),
          ],
        }),
      ],
    }),
  });
}
function Hs({ open: e, onOpenChange: t, member: n, rows: r, stats: i }) {
  if (!n) return null;
  let a = r.filter((e) => e.record?.breakfast_status === `present`).length,
    o = r.filter((e) => e.record?.breakfast_status === `absent`).length,
    s = r.filter((e) => e.record?.lunch_status === `present`).length,
    c = r.filter((e) => e.record?.lunch_status === `absent`).length,
    l = r.filter((e) => e.record?.dinner_status === `present`).length,
    u = r.filter((e) => e.record?.dinner_status === `absent`).length;
  return (0, V.jsx)(de, {
    open: e,
    onOpenChange: t,
    children: (0, V.jsxs)(F, {
      className: `max-w-lg`,
      children: [
        (0, V.jsx)(pe, { children: (0, V.jsxs)(I, { children: [n.name, ` — Monthly Summary`] }) }),
        (0, V.jsxs)(`div`, {
          className: `grid grid-cols-3 gap-3 py-2 text-sm`,
          children: [
            (0, V.jsxs)(`div`, {
              className: `rounded-lg border border-border p-3`,
              children: [
                (0, V.jsx)(`div`, {
                  className: `text-xs uppercase tracking-wide text-muted-foreground`,
                  children: `Breakfast (this month)`,
                }),
                (0, V.jsxs)(`div`, {
                  className: `mt-1 flex items-baseline gap-2`,
                  children: [
                    (0, V.jsx)(`span`, {
                      className: `text-2xl font-bold text-success`,
                      children: a,
                    }),
                    (0, V.jsx)(`span`, {
                      className: `text-xs text-muted-foreground`,
                      children: `present`,
                    }),
                  ],
                }),
                (0, V.jsxs)(`div`, {
                  className: `text-xs text-destructive`,
                  children: [o, ` absent`],
                }),
              ],
            }),
            (0, V.jsxs)(`div`, {
              className: `rounded-lg border border-border p-3`,
              children: [
                (0, V.jsx)(`div`, {
                  className: `text-xs uppercase tracking-wide text-muted-foreground`,
                  children: `Lunch (this month)`,
                }),
                (0, V.jsxs)(`div`, {
                  className: `mt-1 flex items-baseline gap-2`,
                  children: [
                    (0, V.jsx)(`span`, {
                      className: `text-2xl font-bold text-success`,
                      children: s,
                    }),
                    (0, V.jsx)(`span`, {
                      className: `text-xs text-muted-foreground`,
                      children: `present`,
                    }),
                  ],
                }),
                (0, V.jsxs)(`div`, {
                  className: `text-xs text-destructive`,
                  children: [c, ` absent`],
                }),
              ],
            }),
            (0, V.jsxs)(`div`, {
              className: `rounded-lg border border-border p-3`,
              children: [
                (0, V.jsx)(`div`, {
                  className: `text-xs uppercase tracking-wide text-muted-foreground`,
                  children: `Dinner (this month)`,
                }),
                (0, V.jsxs)(`div`, {
                  className: `mt-1 flex items-baseline gap-2`,
                  children: [
                    (0, V.jsx)(`span`, {
                      className: `text-2xl font-bold text-success`,
                      children: l,
                    }),
                    (0, V.jsx)(`span`, {
                      className: `text-xs text-muted-foreground`,
                      children: `present`,
                    }),
                  ],
                }),
                (0, V.jsxs)(`div`, {
                  className: `text-xs text-destructive`,
                  children: [u, ` absent`],
                }),
              ],
            }),
            (0, V.jsxs)(`div`, {
              className: `col-span-3 grid grid-cols-4 gap-3`,
              children: [
                (0, V.jsxs)(`div`, {
                  className: `rounded-lg bg-muted/60 p-3 text-center`,
                  children: [
                    (0, V.jsx)(`div`, {
                      className: `text-xl font-bold`,
                      children: i.breakfastDays,
                    }),
                    (0, V.jsx)(`div`, {
                      className: `text-[11px] uppercase text-muted-foreground`,
                      children: `Lifetime Breakfast`,
                    }),
                  ],
                }),
                (0, V.jsxs)(`div`, {
                  className: `rounded-lg bg-muted/60 p-3 text-center`,
                  children: [
                    (0, V.jsx)(`div`, { className: `text-xl font-bold`, children: i.lunchDays }),
                    (0, V.jsx)(`div`, {
                      className: `text-[11px] uppercase text-muted-foreground`,
                      children: `Lifetime Lunch`,
                    }),
                  ],
                }),
                (0, V.jsxs)(`div`, {
                  className: `rounded-lg bg-muted/60 p-3 text-center`,
                  children: [
                    (0, V.jsx)(`div`, { className: `text-xl font-bold`, children: i.dinnerDays }),
                    (0, V.jsx)(`div`, {
                      className: `text-[11px] uppercase text-muted-foreground`,
                      children: `Lifetime Dinner`,
                    }),
                  ],
                }),
                (0, V.jsxs)(`div`, {
                  className: `rounded-lg bg-muted/60 p-3 text-center`,
                  children: [
                    (0, V.jsxs)(`div`, { className: `text-xl font-bold`, children: [i.pct, `%`] }),
                    (0, V.jsx)(`div`, {
                      className: `text-[11px] uppercase text-muted-foreground`,
                      children: `Attendance`,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
export { Ls as component };
