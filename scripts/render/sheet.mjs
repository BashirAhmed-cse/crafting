import { DARK } from "./engine.mjs";
/** A turn keeps its distance, then steps out to the next one over its last quarter. */
const step = (u) => { const t = u % 1, k = Math.max(0, (t - 0.75) / 0.25); return Math.floor(u) + k * k * (3 - 2 * k); };
/** Coiled sheets for the ray tracer: a flat base that can turn up into a wall. */
const RINGSTEP = 0.33;
/**
 * profile[i] = { r, z, nr, nz, cord }: distance from the core, height and sheet normal of cord i (from 1).
 * A row may have its own `s`, the straight part of its oval, for a bag whose mouth is pressed flat.
 * `over` turns the piece upside down onto its rim, at that height. `lift(row, t)` raises a row off the one below it, in cm.
 * Point of the sheet at row q (may be a fraction) and share t (0 to 1) of the way round, from the middle of the back.
 */
export function sheet({ straight: S0 = 0, profile, at = [0, 0], flip = false, rot = 0, over = 0, lift }) {
  const P = (q) => {
    const i = Math.max(0, Math.min(profile.length - 1, q - 1)), a = profile[Math.floor(i)], b = profile[Math.min(profile.length - 1, Math.floor(i) + 1)], k = i - Math.floor(i);
    const m = (x) => a[x] + (b[x] - a[x]) * k;
    return { r: q < 1 ? Math.max(0.02, a.r * q) : m("r"), z: m("z"), nr: m("nr"), nz: m("nz"), st: a.s === undefined ? S0 : m("s") };
  };
  const point = (q, t) => {
    const { r, z: z0, nr, nz: nz0, st: straight } = P(q), s = straight / 2;
    const up = lift ? lift(q, ((t % 1) + 1) % 1) : 0, z = over ? over - z0 : z0 + up, nz = over ? -nz0 : nz0;
    const len = 2 * straight + 2 * Math.PI * r;
    let d = (((t % 1) + 1) % 1) * len, x, y, cx, cy;
    const arc = Math.PI * r;
    if (d < s) { x = d; y = r; cx = 0; cy = 1; }
    else if (d < s + arc) { const a = Math.PI / 2 - (d - s) / r; cx = Math.cos(a); cy = Math.sin(a); x = s + r * cx; y = r * cy; }
    else if (d < s + arc + straight) { x = s - (d - s - arc); y = -r; cx = 0; cy = -1; }
    else if (d < s + 2 * arc + straight) { const a = -Math.PI / 2 - (d - s - arc - straight) / r; cx = Math.cos(a); cy = Math.sin(a); x = -s + r * cx; y = r * cy; }
    else { x = -s + (d - s - 2 * arc - straight); y = r; cx = 0; cy = 1; }
    const l = Math.hypot(nr, nz) || 1;
    const C = Math.cos(rot), S = Math.sin(rot), X = flip || over ? -x : x, N = flip || over ? -cx : cx;
    return { p: [at[0] + X * C - y * S, at[1] + X * S + y * C, z], n: [((N * C - cy * S) * nr) / l, ((N * S + cy * C) * nr) / l, nz / l], len };
  };
  /** Sew from the start of row `from` up to the start of row `to` (fractions allowed). All rows: 1 to rows + 1. */
  const sew = (model, from, to, { threads = true, tail } = {}) => {
    let q = from, pts = [], cord = profile[Math.max(0, Math.floor(from) - 1)]?.cord;
    const flush = () => { if (pts.length > 1) model.cord(pts, cord); };
    while (q <= to) {
      const f = point(step(q), q % 1);
      // The colour of a turn is the colour of the row it lies in.
      const c = profile[Math.min(profile.length - 1, Math.max(0, Math.floor(q + 1e-6) - 1))].cord;
      pts.push(f);
      if (c !== cord) { flush(); pts = [f]; cord = c; }
      q += Math.min(RINGSTEP, 0.13 + P(q).r * 0.11) / f.len;
    }
    if (tail) for (const p of tail(pts[pts.length - 1].p)) pts.push({ p, n: [0, 0, 1] });
    flush();
    if (!threads) return;
    for (const side of [1, -1]) {
      let z = [], k = 0, dark;
      for (let u = Math.max(1, from); u <= Math.min(to, profile.length) - 1; k++) {
        if (lift && lift(Math.floor(step(u)) + 1, u % 1) - lift(Math.floor(step(u)), u % 1) > 0.1) { model.thread(z, undefined, dark); z = []; u += 0.02; continue; }
        const d = DARK.has(profile[Math.min(profile.length - 1, Math.floor(step(u)) + 1)].cord);
        if (d !== dark) { model.thread(z, undefined, dark); z = []; dark = d; }
        const c = point(step(u) + 0.5 + (k % 2 ? 0.31 : -0.31), u % 1);
        z.push([0, 1, 2].map((i) => c.p[i] + c.n[i] * side * 0.205));
        u += 0.21 / c.len;
      }
      model.thread(z, undefined, dark);
    }
  };
  return { point, sew, rows: profile.length };
}
const cordAt = (segs, n) => segs.find((g) => n >= g.from && n <= g.to).cord;
export const flat = (base) => Array.from({ length: base.turns }, (_, i) => ({ r: (base.open ?? 0) + 0.4 * i + 0.2, z: 0.2, nr: 0, nz: 1, cord: cordAt(base.segs, i + 1) }));
/** Base, then the wall. Wall row 1 is the last turn of the base. */
export function basket(base, wall, leanAt) {
  const p = flat(base);
  let { r, z } = p[p.length - 1];
  for (let n = 2; n <= wall.rows; n++) {
    const a = leanAt(n), k = n < 4 ? 0.6 + 0.13 * n : 1;
    r += 0.4 * Math.sin(a); z += 0.4 * Math.cos(a);
    p.push({ r, z, nr: Math.cos(a) * k, nz: -Math.sin(a) * k, cord: cordAt(wall.segs, n) });
  }
  p[base.turns - 1] = { ...p[base.turns - 1], nr: 0.6, nz: -0.8 };
  for (let i = 0; i < base.turns - 1; i++) p[i].nz = -1; // outside of the piece is below
  return p;
}
/** Straight rows side by side. `place(s, w)` gives the point `s` cm along and `w` cm across, and the direction of its face. */
export function ribbon(m, place, { len, rows, cord, threads = true }) {
  const at = (s, w) => { const f = place(s, w); return { p: f.p, n: f.n }; };
  const n = Math.max(24, Math.round(len / 0.25));
  let pts = [];
  for (let r = 1; r <= rows; r++) {
    const w = 0.4 * (r - 0.5), back = r % 2 === 0, row = Array.from({ length: n + 1 }, (_, i) => 0.2 + (i / n) * (len - 0.4));
    if (back) row.reverse();
    if (r > 1) for (const a of [-60, -30, 0, 30, 60]) { const g = (a * Math.PI) / 180, k = back ? 1 : -1; pts.push(at((back ? len - 0.2 : 0.2) + k * 0.2 * Math.cos(g), w - 0.2 + 0.2 * Math.sin(g))); }
    for (const s of row) pts.push(at(s, w));
  }
  m.cord(pts, cord);
  if (threads) for (const side of [1, -1]) for (let r = 1; r < rows; r++) {
    const c = Math.round(len / 0.105);
    m.thread(Array.from({ length: c }, (_, i) => { const f = place(0.2 + (i / c) * (len - 0.4), 0.4 * r + (i % 2 ? 0.12 : -0.12)); return f.p.map((v, k) => v + f.n[k] * side * 0.205); }), undefined, DARK.has(cord));
  }
}
/** Draws into `m` with every point moved by `f` and every direction by `g`. */
export const moved = (m, f, g) => ({ cord: (pts, c) => m.cord(pts.map((q) => ({ p: f(q.p), n: g(q.n) })), c), thread: (pts, r, d) => m.thread(pts.map(f), r, d) });
