function e(e) {
  let t = e.trim().split(/\s+/);
  return ((t[0]?.[0] ?? ``) + (t[1]?.[0] ?? ``)).toUpperCase();
}
function t(e) {
  let t = [
      `bg-violet-100 text-violet-700`,
      `bg-amber-100 text-amber-700`,
      `bg-rose-100 text-rose-700`,
      `bg-sky-100 text-sky-700`,
      `bg-emerald-100 text-emerald-700`,
      `bg-fuchsia-100 text-fuchsia-700`,
      `bg-orange-100 text-orange-700`,
      `bg-teal-100 text-teal-700`,
    ],
    n = 0;
  for (let t = 0; t < e.length; t++) n = (n * 31 + e.charCodeAt(t)) >>> 0;
  return t[n % t.length];
}
function n(e) {
  return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, `0`)}-${String(e.getDate()).padStart(2, `0`)}`;
}
function r(e, t) {
  let n = t.map((e) =>
      e
        .map((e) => {
          let t = String(e ?? ``);
          return /[",\n]/.test(t) ? `"${t.replace(/"/g, `""`)}"` : t;
        })
        .join(`,`),
    ).join(`
`),
    r = new Blob([n], { type: `text/csv;charset=utf-8;` }),
    i = URL.createObjectURL(r),
    a = document.createElement(`a`);
  ((a.href = i), (a.download = e), a.click(), URL.revokeObjectURL(i));
}
export { e as i, r as n, n as r, t };
