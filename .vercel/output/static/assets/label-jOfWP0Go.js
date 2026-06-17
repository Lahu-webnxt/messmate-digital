import { a as e, n as t, t as n } from "./jsx-runtime-n5LQ9ujS.js";
import { I as r, K as i, M as a } from "./index-DBPa61gr.js";
var o = e(t(), 1);
function s(e) {
  let t = o.useRef({ value: e, previous: e });
  return o.useMemo(
    () => (
      t.current.value !== e && ((t.current.previous = t.current.value), (t.current.value = e)),
      t.current.previous
    ),
    [e],
  );
}
var c = n(),
  l = `Label`,
  u = o.forwardRef((e, t) =>
    (0, c.jsx)(a.label, {
      ...e,
      ref: t,
      onMouseDown: (t) => {
        t.target.closest(`button, input, select, textarea`) ||
          (e.onMouseDown?.(t), !t.defaultPrevented && t.detail > 1 && t.preventDefault());
      },
    }),
  );
u.displayName = l;
var d = u,
  f = i(
    `text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70`,
  ),
  p = o.forwardRef(({ className: e, ...t }, n) =>
    (0, c.jsx)(d, { ref: n, className: r(f(), e), ...t }),
  );
p.displayName = d.displayName;
export { s as n, p as t };
