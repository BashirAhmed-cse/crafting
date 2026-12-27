import { LEAN, LEG, ON_WALL, regions, SIDE, STRAP, toteBase, toteWall } from "@/content/new/atelier";
import { basket, flat, sheet } from "../sheet.mjs";

const lean = (LEAN * Math.PI) / 180;
const profile = basket(toteBase, toteWall, () => lean);
const body = sheet({ straight: 13.6, profile });
const base = sheet({ straight: 13.6, profile: flat(toteBase) });
const N = toteBase.turns; // profile row N + n - 1 is wall row n
const ease = (v) => { const u = Math.max(0, Math.min(1, v)); return u * u * (3 - 2 * u); };
/** Point on the outside of the front wall, `s` cm above the bottom of the strap. */
const wallAt = (s) => {
  const i = Math.min(profile.length - 1, N + s / 0.4), a = profile[Math.floor(i)], b = profile[Math.min(profile.length - 1, Math.floor(i) + 1)], k = i - Math.floor(i);
  const r = a.r + (b.r - a.r) * k, z = a.z + (b.z - a.z) * k;
  return [-(r + 0.41 * Math.cos(lean)), z - 0.41 * Math.sin(lean)];
};
/** Middle of the strap at `s`, its width direction w and its outer face n. */
const worn = (s) => {
  if (s > STRAP / 2) { const q = worn(STRAP - s); return { p: [-q.p[0], q.p[1], q.p[2]], w: [q.w[0], -q.w[1], q.w[2]].map((v) => -v), n: [-q.n[0], q.n[1], q.n[2]] }; }
  if (s <= ON_WALL) { const [y, z] = wallAt(s); return { p: [-SIDE, y, z], w: [1, 0, 0], n: [0, -Math.cos(lean), -Math.sin(lean)] }; }
  const [y, z] = wallAt(ON_WALL), u = s - ON_WALL, g = (ease(u / LEG) * Math.PI) / 2;
  if (u <= LEG) return { p: [-SIDE, y + 0.6 * ease(u / LEG), z + u], w: [Math.cos(g), Math.sin(g), 0], n: [-Math.sin(g) * -1 * -1, -Math.cos(g), 0] };
  const a = (u - LEG) / SIDE;
  return { p: [-SIDE * Math.cos(a), y + 0.6, z + LEG + SIDE * Math.sin(a)], w: [0, 1, 0], n: [-Math.cos(a), 0, Math.sin(a)] };
};
/** Sewn up to `to`, then hanging over to the outside and lying on the table. */
const hanging = (to, x) => (s) => {
  if (s <= to) { const [y, z] = wallAt(s); return { p: [x, y, z], w: [1, 0, 0], n: [0, -Math.cos(lean), -Math.sin(lean)] }; }
  const [y, z] = wallAt(to), R = 1.1, u = s - to;
  if (u < Math.PI * R) { const a = u / R; return { p: [x, y - R + R * Math.cos(a), z + R * Math.sin(a)], w: [1, 0, 0], n: [0, -Math.cos(a), -Math.sin(a)] }; }
  const v = u - Math.PI * R, r2 = 1.6, drop = Math.max(0, z - 0.2 - r2);
  if (v < drop) return { p: [x, y - 2 * R, z - v], w: [1, 0, 0], n: [0, 1, 0] };
  const q = v - drop, a = Math.min(Math.PI / 2, q / r2);
  return { p: [x, y - 2 * R - r2 + r2 * Math.cos(a) - Math.max(0, q - (r2 * Math.PI) / 2), z - drop - r2 * Math.sin(a)], w: [1, 0, 0], n: [0, Math.cos(a), Math.sin(a)] };
};
const lying = (s) => ({ p: [s - 12, 0, 0.2], w: [0, 1, 0], n: [0, 0, 1] });
const strap = (m, place, from, to, turn = false) => {
  const q = turn ? (v) => [-v[0], -v[1], v[2]] : (v) => v;
  const c = Math.ceil((to - from) / 0.3);
  const at = (s, u, k = 0) => { const f = place(s); return { p: q(f.p.map((v, i) => v + f.w[i] * u + f.n[i] * k)), n: q(f.n) }; };
  for (let r = 0; r < 6; r++) m.cord(Array.from({ length: c + 1 }, (_, i) => at(from + ((to - from) * i) / c, (r - 2.5) * 0.4)), "mustard");
  for (const side of [1, -1]) for (let r = 0; r < 5; r++) { const n = Math.round((to - from) / 0.105); m.thread(Array.from({ length: n }, (_, i) => at(from + ((to - from) * i) / n, (r - 2) * 0.4 + (i % 2 ? 0.12 : -0.12), side * 0.205).p)); }
};
/** Dense seams that hold the strap on the wall. */
const hold = (m, x, from, to, turn, top) => {
  const q = turn ? (v) => [-v[0], -v[1], v[2]] : (v) => v;
  const pt = (s, u) => { const [y, z] = wallAt(s); return q([x + u, y - 0.23, z]); };
  const run = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / 0.13), dx = (b[0] - a[0]) / l, dy = (b[1] - a[1]) / l; m.thread(Array.from({ length: n }, (_, i) => { const k = (i / n) * l, g = i % 2 ? 0.17 : -0.17; return pt(a[0] + dx * k - dy * g, a[1] + dy * k + dx * g); }), 0.032); };
  for (const e of [-0.8, 0.8]) run([from + 0.2, e], [to - 0.2, e]);
  if (!from) run([0.4, -0.8], [0.4, 0.8]);
  if (top) { run([to - 0.4, -0.8], [to - 0.4, 0.8]); run([to - 3, -0.8], [to - 3, 0.8]); run([to - 3, -0.8], [to - 0.4, 0.8]); run([to - 3, 0.8], [to - 0.4, -0.8]); }
};
const wallTo = (row) => (m) => body.sew(m, 0.76, N - 1 + row + 1);
const all = (m) => { wallTo(72)(m); for (const t of [false, true]) { strap(m, worn, 0, STRAP, t); for (const x of [-SIDE, SIDE]) hold(m, x, 0, ON_WALL, t, true); } };
const stage = (row, to, len) => (m) => { wallTo(row)(m); for (const t of [false, true]) for (const x of [-SIDE, SIDE]) { strap(m, hanging(to, x), 0, len, t); hold(m, x, 0, to, t, false); } };
const loose = (p) => Array.from({ length: 60 }, (_, i) => [p[0] + (i + 1) * 0.3, p[1] + 0.036 * i, 0.2]);
const along = (s, q, a, b, up = 0.7) => () => Array.from({ length: 15 }, (_, i) => { const f = s.point(q, a + ((b - a) * i) / 14).p; return [f[0], f[1], f[2] + up]; });
const atelier = {
  hero: { eye: [-46, -88, 44], at: [0, 0, 23], fov: 31, W: 1100, H: 1000, draw: all },
  views: Object.fromEntries(Object.entries(regions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -18, 22], at: [2, 0, 0], fov: 38, draw: (m) => base.sew(m, 0.76, 2.02, { threads: false, tail: loose }) },
    2: { eye: [0, -30, 34], at: [2, 0, 0], fov: 39, draw: (m) => base.sew(m, 0.76, 19, { tail: loose }), arrow: along(base, 18.6, 0.1, 0.22, 1) },
    3: { eye: [-9, -11, 13], at: [-4, 0.5, 0], fov: 46, draw: (m) => strap(m, lying, 0, STRAP) },
    4: { eye: [9, 34, 20], at: [0, 2, 0], fov: 38, draw: (m) => body.sew(m, 0.76, 20.6) },
    5: { eye: [-15, -44, 28], at: [0, -4, 1.5], fov: 40, draw: stage(10, 3, 30) },
    6: { eye: [-20, -60, 36], at: [0, -4, 7], fov: 38, draw: stage(40, 15, 46) },
    7: { eye: [-14, -48, 42], at: [-1, -10, 28], fov: 22, draw: all },
    8: { eye: [38, -84, 40], at: [0, 0, 23], fov: 33, draw: all },
  },
};
export default atelier;
