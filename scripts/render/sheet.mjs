/** A turn keeps its distance, then steps out to the next one over its last quarter. */
const step = (u) => { const t = u % 1, k = Math.max(0, (t - 0.75) / 0.25); return Math.floor(u) + k * k * (3 - 2 * k); };
/** Coiled sheets for the ray tracer: a flat base that can turn up into a wall. */
const RINGSTEP = 0.33;
/**
 * profile[i] = { r, z, nr, nz, cord }: distance from the core, height and sheet normal of cord i (from 1).
 * Point of the sheet at row q (may be a fraction) and share t (0 to 1) of the way round, from the middle of the back.
 */
export function sheet({ straight = 0, profile, at = [0, 0], flip = false, rot = 0 }) {
  const s = straight / 2;
  const P = (q) => {
    const i = Math.max(0, Math.min(profile.length - 1, q - 1)), a = profile[Math.floor(i)], b = profile[Math.min(profile.length - 1, Math.floor(i) + 1)], k = i - Math.floor(i);
    const m = (x) => a[x] + (b[x] - a[x]) * k;
    return { r: q < 1 ? Math.max(0.02, a.r * q) : m("r"), z: m("z"), nr: m("nr"), nz: m("nz") };
  };
  const point = (q, t) => {
    const { r, z, nr, nz } = P(q);
    const len = 2 * straight + 2 * Math.PI * r;
    let d = (((t % 1) + 1) % 1) * len, x, y, cx, cy;
    const arc = Math.PI * r;
    if (d < s) { x = d; y = r; cx = 0; cy = 1; }
    else if (d < s + arc) { const a = Math.PI / 2 - (d - s) / r; cx = Math.cos(a); cy = Math.sin(a); x = s + r * cx; y = r * cy; }
    else if (d < s + arc + straight) { x = s - (d - s - arc); y = -r; cx = 0; cy = -1; }
    else if (d < s + 2 * arc + straight) { const a = -Math.PI / 2 - (d - s - arc - straight) / r; cx = Math.cos(a); cy = Math.sin(a); x = -s + r * cx; y = r * cy; }
    else { x = -s + (d - s - 2 * arc - straight); y = r; cx = 0; cy = 1; }
    const l = Math.hypot(nr, nz) || 1;
    const C = Math.cos(rot), S = Math.sin(rot), X = flip ? -x : x, N = flip ? -cx : cx;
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
      let z = [], k = 0;
      for (let u = Math.max(1, from); u <= Math.min(to, profile.length) - 1; k++) {
        const c = point(step(u) + 0.5 + (k % 2 ? 0.31 : -0.31), u % 1);
        z.push([0, 1, 2].map((i) => c.p[i] + c.n[i] * side * 0.205));
        u += 0.21 / c.len;
      }
      model.thread(z);
    }
  };
  return { point, sew, rows: profile.length };
}
const cordAt = (segs, n) => segs.find((g) => n >= g.from && n <= g.to).cord;
export const flat = (base) => Array.from({ length: base.turns }, (_, i) => ({ r: 0.4 * i + 0.2, z: 0.2, nr: 0, nz: 1, cord: cordAt(base.segs, i + 1) }));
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
