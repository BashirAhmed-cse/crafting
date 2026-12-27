import { STRIP, stripSegs, trayBase, trayWall, wave } from "@/content/new/ripple";
import { basketRegions } from "@/content/new/spec";
import { basket, flat, sheet } from "../sheet.mjs";

const body = sheet({ profile: basket(trayBase, trayWall, () => 0) });
const base = sheet({ profile: flat(trayBase) });
const R = basketRegions(trayBase, trayWall);
const tray = (m) => body.sew(m, 0.35, body.rows + 1);
const colour = (n) => stripSegs.find((s) => n >= s.from && n <= s.to).cord;
/** `place(s, h)` gives the point at `s` cm along and `h` cm up the strip, and the direction of its face. */
const strip = (m, place, rows = 14) => {
  const at = (s, h) => { const f = place(s, h); return { p: f.p, n: f.n }; };
  let pts = [];
  for (let n = 1; n <= rows; n++) {
    const h = 0.4 * (n - 0.5), row = Array.from({ length: 121 }, (_, i) => 0.2 + (i / 120) * (STRIP - 0.4));
    if (n % 2 === 0) row.reverse();
    if (pts.length) { const e = n % 2 === 0 ? STRIP - 0.2 : 0.2, k = n % 2 === 0 ? 1 : -1; for (const a of [-60, -30, 0, 30, 60]) { const g = (a * Math.PI) / 180; pts.push(at(e + k * 0.2 * Math.cos(g), h - 0.2 + 0.2 * Math.sin(g))); } }
    for (const s of row) pts.push(at(s, h));
    if (n === rows || colour(n + 1) !== colour(n)) { m.cord(pts, colour(n)); pts = []; }
  }
  for (const side of [1, -1]) for (let n = 1; n < rows; n++) {
    const c = Math.round(STRIP / 0.105);
    m.thread(Array.from({ length: c }, (_, i) => { const f = place(0.2 + (i / c) * (STRIP - 0.4), 0.4 * n + (i % 2 ? 0.12 : -0.12)); return f.p.map((v, k) => v + f.n[k] * side * 0.205); }));
  }
};
const lying = (s, h) => ({ p: [s - STRIP / 2, h - 2.8, 0.2], n: [0, 0, 1] });
const standing = (z) => (s, h) => { const { p, d } = wave(s); return { p: [p[0], p[1], z + h], n: [-d[1], d[0], 0] }; };
/** Hand stitches where the divider meets the floor and the wall. */
const hand = (m) => {
  for (let s = 0.8; s < STRIP; s += 0.8) { const { p, d } = wave(s); for (const k of [1, -1]) m.thread([[p[0] - d[1] * 0.2 * k, p[1] + d[0] * 0.2 * k, 0.72], [p[0] - d[1] * 0.42 * k, p[1] + d[0] * 0.42 * k, 0.42]], 0.03); }
};
const all = (m) => { tray(m); strip(m, standing(0.4)); hand(m); };
const loose = (p) => Array.from({ length: 60 }, (_, i) => [p[0] + (i + 1) * 0.3, p[1] + 0.036 * i, 0.2]);
const ring = (s, q, a, b, up = 0.7) => () => Array.from({ length: 15 }, (_, i) => { const f = s.point(q, a + ((b - a) * i) / 14).p; return [f[0], f[1], f[2] + up]; });
const ripple = {
  hero: { eye: [-9, -38, 34], at: [0, 0.2, 2.6], fov: 33, W: 1100, H: 900, draw: all },
  views: Object.fromEntries(Object.entries(R).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -11, 14], at: [1.5, 0, 0], fov: 36, draw: (m) => base.sew(m, 0.35, 7, { tail: loose }), arrow: ring(base, 7.6, 0.08, 0.32) },
    2: { eye: [0, -28, 34], at: [2, 0, 0], fov: 38, draw: (m) => base.sew(m, 0.35, 31, { tail: loose }), arrow: ring(base, 31, 0.07, 0.2) },
    3: { eye: [8, 32, 20], at: [0, 2, 0], fov: 38, draw: (m) => body.sew(m, 0.35, 32.6) },
    4: { eye: [-6, 36, 16], at: [0, 10, 4.6], fov: 24, draw: (m) => body.sew(m, 0.35, 46.4) },
    5: { eye: [-8, -38, 32], at: [0, 0, 2.6], fov: 36, draw: tray },
    6: { eye: [0, -20, 26], at: [0, 0, 0], fov: 46, draw: (m) => strip(m, lying) },
    7: { eye: [-6, -28, 22], at: [0, 0, 2.4], fov: 44, draw: (m) => strip(m, standing(0)) },
    8: { eye: [6, -24, 34], at: [0, 0, 2], fov: 42, draw: all },
  },
};
export default ripple;
