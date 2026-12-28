import { bowlBase, bowlWall, disc, HIGH, lean, lift, MID, MOUTH, swirlRegions } from "@/content/new/swirl";
import { basket, flat, sheet } from "../sheet.mjs";
import { looseEnd, turnArrow } from "../free.mjs";

const rad = (d) => (d * Math.PI) / 180;
const profile = basket(bowlBase, bowlWall, (n) => rad(lean(n)));
const bowl = sheet({ profile }), base = sheet({ profile: flat(bowlBase) }), coin = sheet({ profile: flat(disc), rot: Math.PI / 2 });
const rows = profile.slice(bowlBase.turns - 1);
/** Radius of the wall at a height above the table. */
const radius = (h) => { for (let i = 1; i < rows.length; i++) if (rows[i].z >= h) { const a = rows[i - 1], b = rows[i], k = (h - a.z) / (b.z - a.z); return a.r + (b.r - a.r) * Math.max(0, k); } return rows[rows.length - 1].r; };
/** Front of the bowl, one cord outside the wall. */
const on = (out) => (x, h) => { const r = radius(h) + out, g = x / radius(MID); return { p: [r * Math.sin(g), -r * Math.cos(g), h], n: [Math.sin(g), -Math.cos(g), 0] }; };
const face = on(0.42);
const pinned = (m) => coin.sew({ cord: (p, c) => m.cord(p.map((q) => face(q.p[0], q.p[1] + MID)), c), thread: (p) => m.thread(p.map((q) => { const f = face(q[0], q[1] + MID); return f.p.map((v, k) => v + f.n[k] * (q[2] - 0.2)); })) }, 0.35, 11);
const rimAt = (g) => { const r = MOUTH / 2 - 0.2; return { p: [r * Math.sin(g), -r * Math.cos(g), HIGH - 0.2], n: [Math.sin(g), -Math.cos(g), 0] }; };
const tail = (m, share) => {
  const last = lift[lift.length - 1][0] / radius(MID), end = 2 * Math.PI - 0.2;
  const pts = lift.map(([x, h], i) => { const t = Math.min(1, Math.max(0, (h - 9.6) / (HIGH - 0.2 - 9.6))), f = face(x, h), g = rimAt(x / radius(MID)); return { p: f.p.map((v, k) => v + (g.p[k] - v) * (i > 24 ? t * t : 0)), n: f.n }; });
  for (let g = last; g < last + (end - last) * share; g += 0.03) pts.push(rimAt(g));
  m.cord(pts, "ivory");
};
const wall = (m) => bowl.sew(m, 0.35, bowl.rows + 1);
const all = (m) => { wall(m); pinned(m); tail(m, 1); };
const V = swirlRegions;
export default {
  views: Object.fromEntries(Object.entries(V).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -11, 14], at: [1.5, 0, 0], fov: 36, draw: (m) => base.sew(m, 0.35, 7, { tail: looseEnd() }), arrow: turnArrow(base, 7.6, 0.08, 0.32) },
    2: { eye: [0, -18, 22], at: [1.5, 0, 0], fov: 38, draw: (m) => base.sew(m, 0.35, 17, { tail: looseEnd() }), arrow: turnArrow(base, 17, 0.07, 0.2) },
    3: { eye: [5, -28, 20], at: [0, 0, 1], fov: 34, draw: (m) => bowl.sew(m, 0.35, 23.6) },
    4: { eye: [5, 32, 16], at: [0, 0, 2], fov: 34, draw: (m) => bowl.sew(m, 0.35, 27.6) },
    5: { eye: [5, -38, 17], at: [0, 0, 5.6], fov: 32, draw: wall },
    6: { eye: [2, -15, 18], at: [2.4, 0, 0], fov: 40, draw: (m) => sheet({ profile: flat(disc) }).sew(m, 0.35, 11, { tail: looseEnd(24) }) },
    7: { eye: [-4, -36, 21], at: [0, 0, 5.8], fov: 32, draw: (m) => { wall(m); pinned(m); tail(m, 0.18); } },
    8: { eye: [0, -38, 20], at: [0, 0, 6], fov: 31, draw: all },
  },
};
