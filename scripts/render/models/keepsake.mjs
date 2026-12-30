import { border, BOX, boxRow, cornerPath, FILL, FLOOR, HIGH, keepsakeRegions, lidOval, lip, LOOP } from "@/content/new/keepsake";
import { flat, ribbon, sheet } from "../sheet.mjs";
import { lying, pathOn, seamOn } from "../free.mjs";
import { dense, stuck } from "../wall.mjs";

const c = "pale", up = (z) => (x, y, o = 0) => ({ p: [x, y, z + o], n: [0, 0, 1] });
const floor = (m) => ribbon(m, (s, w) => ({ p: [s - FLOOR.long / 2, w - 0.2 * FLOOR.rows, 0.2], n: [0, 0, 1] }), { len: FLOOR.long, rows: FLOOR.rows, cord: c });
/** Rows of the wall, faces turned outwards. */
const side = (z) => (x, y) => { const h = Math.abs(x) > BOX.long / 2 - 0.5 ? [Math.sign(x), 0] : [0, Math.sign(y)]; return { p: [x, y, z], n: [...h, 0] }; };
const box = (m, rows) => { const p = dense([...boxRow, boxRow[0]]); for (let i = 1; i <= rows; i++) { m.cord(p.map(([x, y]) => side(0.4 * i + 0.2)(x, y)), c); if (i > 1) for (const o of [0.205, -0.205]) { const z = []; for (let k = 0; k < p.length; k++) for (const t of [0, 0.35, 0.7]) { const q = p[Math.min(p.length - 1, k + 1)], x = p[k][0] + (q[0] - p[k][0]) * t, y = p[k][1] + (q[1] - p[k][1]) * t, f = side(0.4 * i)(x, y); z.push([f.p[0] + f.n[0] * o, f.p[1] + f.n[1] * o, 0.4 * i + (z.length % 2 ? 0.12 : -0.12)]); } m.thread(z); } } };
const oval = sheet({ straight: lidOval.straight, profile: flat(lidOval) });
const lid = (m, z, corners = 4, edge = true) => {
  const put = up(z);
  stuck(oval, m, put, 24);
  for (const [a, b] of [[1, 1], [-1, 1], [-1, -1], [1, -1]].slice(0, corners)) pathOn(m, dense(cornerPath(FILL).map(([x, y]) => [a * x, b * y])), put, c);
  if (edge) { pathOn(m, dense([...border, border[0]]), put, c); seamOn(m, dense([...border, border[0]]).map(([x, y]) => [x * 0.985, y * 0.978]), put); }
};
const loop = (m, z) => {
  for (const d of [-0.2, 0.2]) { const pts = []; for (let i = 0; i <= 40; i++) { const g = -Math.PI / 2 + 0.42 + (i / 40) * (2 * Math.PI - 0.84), r = 1.9 + d; pts.push([r * 0.95 * Math.cos(g), z + 3.4 + r * 1.05 * Math.sin(g)]); } const s = pts[0], e = pts[pts.length - 1]; m.cord([[0.4 + d, z], [0.5 + d, z + 0.8], s, ...pts.slice(1, -1), e, [-0.5 - d, z + 0.8], [-0.4 - d, z]].map(([x, h]) => ({ p: [x, 0, h], n: [0, -1, 0] })), c); }
  for (let i = 0; i < LOOP.wraps; i++) m.cord(Array.from({ length: 21 }, (_, k) => { const g = (k / 20) * 2 * Math.PI; return { p: [1.02 * Math.cos(g), 0.46 * Math.sin(g), z + 0.45 + 0.38 * i], n: [Math.cos(g), Math.sin(g), 0] }; }), c);
};
const all = (m) => { floor(m); box(m, BOX.rows); lid(m, HIGH + 0.2); loop(m, HIGH + 0.4); };
export default {
  views: Object.fromEntries(Object.entries(keepsakeRegions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -28, 34], at: [0, 0, 0], fov: 40, draw: floor },
    2: { eye: [10, -34, 28], at: [0, 0, 1], fov: 40, draw: (m) => { floor(m); box(m, 3); } },
    3: { eye: [14, -38, 28], at: [0, 0, 4], fov: 40, draw: (m) => { floor(m); box(m, BOX.rows); } },
    4: { eye: [0, -28, 34], at: [0, 0, 0], fov: 40, draw: (m) => lid(m, 0.2, 2, false) },
    5: { eye: [0, -28, 34], at: [0, 0, 0], fov: 40, draw: (m) => { lid(m, 0.2); for (let i = 0; i < 3; i++) pathOn(m, dense([...lip, lip[0]]), up(0.6 + 0.4 * i), c); for (let i = 0; i < 40; i++) { const g = lip[Math.round((i / 40) * (lip.length - 1))]; m.thread([[g[0] * 0.975, g[1] * 0.965, 0.42], [g[0] * 1.012, g[1] * 1.018, 0.9]], 0.03); } } },
    6: { eye: [16, -40, 28], at: [0, 0, 6.6], fov: 40, draw: all },
  },
};
void lying;
