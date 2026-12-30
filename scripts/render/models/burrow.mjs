import { AROUND, burrowBase, burrowRegions, burrowWall, EAR, earAt, HIGH, LEAN, TOP, TOY } from "@/content/new/burrow";
import { basket, flat, sheet } from "../sheet.mjs";
import { looseEnd, turnArrow } from "../free.mjs";

const profile = basket(burrowBase, burrowWall, () => (LEAN * Math.PI) / 180);
const body = sheet({ profile }), base = sheet({ profile: flat(burrowBase) });
const wall = (m, to = body.rows + 1) => body.sew(m, 0.35, to);
const R = TOP.width / 2 - 0.2, first = body.rows;
/** Ear row k, share t of the way round from the middle of the back. */
const at = (k, t, out = 0) => {
  const s = t * AROUND, c = [AROUND / 8, (AROUND * 7) / 8], up = Math.max(...c.map((m) => earAt((s - m) / (EAR.wide / 2)))), a = Math.PI / 2 - 2 * Math.PI * t, r = R + out;
  return { p: [r * Math.cos(a), r * Math.sin(a), HIGH - 0.2 + 0.4 * k + up], n: [Math.cos(a), Math.sin(a), 0] };
};
const ears = (m, rows, to = 1) => {
  const N = 420, n = Math.round(N * to);
  for (let k = 1; k <= rows; k++) m.cord(Array.from({ length: n + 1 }, (_, i) => at(k, i / N)), "olive");
  for (const side of [1, -1]) for (let k = 0; k < rows; k++) {
    let z = [];
    for (let i = 0; i < 1240 * to; i++) {
      const t = i / 1240, f = at(k + 0.5 + (i % 2 ? 0.3 : -0.3), t, side * 0.205);
      if (k === 0 && f.p[2] > HIGH + 0.5) { if (z.length > 1) m.thread(z); z = []; } else z.push(f.p);
    }
    if (z.length > 1) m.thread(z);
  }
};
const ball = (m, c) => {
  [[1.5, [0, 1, 2]], [1.66, [1, 2, 0]], [1.8, [2, 0, 1]]].forEach(([r, [a, b, d]]) => {
    for (const o of [-0.84, -0.42, 0, 0.42, 0.84]) { const q = Math.sqrt(r * r - o * o); m.cord(Array.from({ length: 49 }, (_, i) => { const g = (i / 48) * 2 * Math.PI, n = [0, 0, 0]; n[a] = (q * Math.cos(g)) / r; n[b] = (q * Math.sin(g)) / r; n[d] = o / r; return { p: n.map((v, k) => c[k] + v * r), n }; }), "olive"); }
  });
};
const toy = (m) => {
  const g = -0.35, d = [Math.cos(g), Math.sin(g)], pts = [];
  for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI; pts.push([R + 0.45 - 0.45 * Math.cos(a), HIGH + 0.9 + 0.5 * Math.sin(a)]); }
  for (let i = 1; i <= 30; i++) { const z = HIGH + 0.9 - ((HIGH + 0.4) * i) / 30, x = R + 0.9 - Math.max(0, HIGH - z) * 0.05 + Math.max(0, 1.6 - z) ** 2 * 0.7; pts.push([x, Math.max(0.2, z)]); }
  const e = pts[pts.length - 1];
  for (let i = 1; i <= 24; i++) pts.push([e[0] + i * 0.36, 0.2 + Math.max(0, i - 19) * 0.12]);
  m.cord(pts.map(([x, z]) => ({ p: [x * d[0] - Math.max(0, x - R - 2) * 0.35, x * d[1] - Math.max(0, x - R - 2) * 0.8, z], n: [d[0], d[1], 0.3] })), "olive");
  const x = pts[pts.length - 1][0] + 1.6;
  ball(m, [x * d[0] - (x - R - 2) * 0.35, x * d[1] - (x - R - 2) * 0.8, 2]);
};
const all = (m) => { wall(m); ears(m, EAR.rows); };
void first; void TOY;
export default {
  views: Object.fromEntries(Object.entries(burrowRegions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -11, 14], at: [1.5, 0, 0], fov: 36, draw: (m) => base.sew(m, 0.35, 7, { tail: looseEnd() }), arrow: turnArrow(base, 7.6, 0.08, 0.32) },
    2: { eye: [0, -42, 52], at: [2, 0, 0], fov: 36, draw: (m) => base.sew(m, 0.35, 50, { tail: looseEnd(24) }), arrow: turnArrow(base, 50, 0.07, 0.2) },
    3: { eye: [12, -58, 40], at: [0, 0, 2], fov: 36, draw: (m) => wall(m, 65.6) },
    4: { eye: [12, -60, 40], at: [0, 0, 5], fov: 36, draw: (m) => wall(m) },
    5: { eye: [14, -58, 38], at: [0, 0, 7], fov: 36, draw: (m) => { wall(m); ears(m, 1, 0.3); } },
    6: { eye: [8, -60, 34], at: [0, 0, 7], fov: 36, draw: all },
    7: { eye: [14, -64, 36], at: [4, 0, 6], fov: 38, draw: (m) => { all(m); toy(m); } },
  },
};
