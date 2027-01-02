/** Helpers for things that sit on the outside of a finished oval or round wall, and for closed rows along a drawn outline. */
/** `profile`: rows of the wall from basket(), last one at the rim. x runs along the wall from the front middle, d is cm below the rim. */
export const onWall = (profile, straight, side = -1) => (x, d, out = 0) => {
  const last = profile[profile.length - 1], q = Math.max(0, profile.length - 1 - d / 0.4), i = Math.min(profile.length - 1, Math.floor(q)), a = profile[i], b = profile[Math.min(profile.length - 1, i + 1)], k = q - i;
  const r = d <= 0 ? last.r : a.r + (b.r - a.r) * k, z = d <= 0 ? last.z - d : a.z + (b.z - a.z) * k, up = Math.max(0, d) ? [b.r - a.r || last.r - profile[profile.length - 2].r, b.z - a.z || 0.38] : [0, 1], l = Math.hypot(...up), n = [up[1] / l, -up[0] / l];
  const own = last.s === undefined ? straight : d <= 0 ? last.s : a.s + (b.s - a.s) * k;
  const s = own / 2, e = Math.max(0, Math.abs(x) - s), g = Math.sign(x) || 1, t = d <= 0 ? 0 : e / r;
  const R = r + out * n[0], cx = Math.min(Math.abs(x), s);
  // Above the rim the cords stay in one flat plane.
  if (d <= 0) { const t0 = e / r, y0 = r * Math.cos(t0) + out; return { p: [-side * x, side * y0, z], n: [0, side, 0] }; }
  return { p: [-side * g * (cx + R * Math.sin(t)), side * R * Math.cos(t), z + out * n[1]], n: [-side * g * Math.sin(t) * n[0], side * Math.cos(t) * n[0], n[1]] };
};
/** Sews a flat piece onto a place: `put(x, y, out)` gives the point for x, y of the flat piece. */
export const stuck = (piece, m, put, to) => piece.sew({ cord: (p, c) => m.cord(p.map((q) => put(q.p[0], q.p[1], 0)), c), thread: (p, r, d) => m.thread(p.map((q) => put(q[0], q[1], q[2] - 0.2).p), r, d) }, 0.35, to);
/** Dense copy of a path, so bends stay smooth when it is laid in space. */
export const dense = (pts, step = 0.3) => { const out = [pts[0]]; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)); for (let k = 1; k <= n; k++) out.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); } return out; };
/** Point on an oval of radius r, `s` cm from the front middle, to the right seen from the front. */
export const ovalAt = (straight, r, s) => {
  const h = straight / 2, arc = Math.PI * r, L = 2 * straight + 2 * arc; let d = ((s % L) + L) % L;
  if (d < h) return { p: [d, -r], n: [0, -1] };
  if (d < h + arc) { const a = (d - h) / r; return { p: [h + r * Math.sin(a), -r * Math.cos(a)], n: [Math.sin(a), -Math.cos(a)] }; }
  if (d < h + arc + straight) return { p: [h - (d - h - arc), r], n: [0, 1] };
  if (d < h + 2 * arc + straight) { const a = (d - h - arc - straight) / r; return { p: [-h - r * Math.sin(a), r * Math.cos(a)], n: [-Math.sin(a), Math.cos(a)] }; }
  return { p: [d - L, -r], n: [0, -1] };
};
