import { endDisc, endX, mainDisc, oneScroll, region, scrollPath, scrolls, sideRegion } from "@/content/new/flourish";
import { flat, sheet } from "../sheet.mjs";

const big = sheet({ profile: flat(mainDisc) });
const right = sheet({ profile: flat(endDisc), at: [endX, 0] });
const left = sheet({ profile: flat(endDisc), at: [-endX, 0] });
const full = (s) => (m) => s.sew(m, 0.35, s.rows + 1);
const up = { n: [0, 0, 1] };
/** Zigzag over a groove between two points lists that run side by side is drawn as short crossing stitches. */
const coilStitch = (m, c, turns) => {
  for (const z of [0.4, 0]) for (let r = 0.4; r < 0.4 * turns - 0.1; r += 0.4) {
    const n = Math.max(6, Math.round((2 * Math.PI * r) / 0.21 / 2) * 2);
    m.thread(Array.from({ length: n + 1 }, (_, i) => { const g = (i / n) * 2 * Math.PI, q = r + (i % 2 ? 0.12 : -0.12); return [c[0] + q * Math.cos(g), c[1] + q * Math.sin(g), z]; }));
  }
};
export const scroll = (m, s, color = "sky") => {
  const p = scrollPath(s);
  const to = (l) => l.map(([x, y]) => ({ p: [x, y, 0.2], ...up }));
  const [a, b] = p.link;
  m.cord(to([...p.big, ...Array.from({ length: 24 }, (_, i) => [a[0] + ((b[0] - a[0]) * (i + 1)) / 25, a[1] + ((b[1] - a[1]) * (i + 1)) / 25]), ...[...p.small].reverse()]), color);
  coilStitch(m, s.a, 6);
  coilStitch(m, s.b, 4);
};
/** A few stitches where two pieces touch. */
const seam = (m, c, d, len) => {
  const l = Math.hypot(...d), u = [d[0] / l, d[1] / l], v = [-u[1], u[0]], n = Math.round(len / 0.11);
  m.thread(Array.from({ length: n }, (_, i) => { const s = (i / n - 0.5) * len, q = i % 2 ? 0.2 : -0.2; return [c[0] + u[0] * q + v[0] * s, c[1] + u[1] * q + v[1] * s, 0.42]; }), 0.028);
};
const joints = (m, list = scrolls) => {
  for (const x of [14.4, -14.4]) seam(m, [x, 0], [1, 0], 2);
  for (const s of list) {
    for (const [o, r] of [[[0, 0], 14.4], [[endX, 0], 8.8], [[-endX, 0], 8.8]]) for (const c of [s.a, s.b]) {
      const d = [c[0] - o[0], c[1] - o[1]], l = Math.hypot(...d);
      if (l < r + 2.45 && l > r + 1.55) seam(m, [o[0] + (d[0] / l) * r, o[1] + (d[1] / l) * r], d, 1.3);
    }
  }
};
const discs = (m) => { full(big)(m); full(right)(m); full(left)(m); };
const all = (m) => { discs(m); for (const s of scrolls) scroll(m, s); joints(m); };
const loose = (p) => Array.from({ length: 60 }, (_, i) => [p[0] + (i + 1) * 0.3, p[1] + 0.05 * i, 0.2]);
const ring = (s, q, a, b) => () => Array.from({ length: 15 }, (_, i) => { const f = s.point(q, a + ((b - a) * i) / 14).p; return [f[0], f[1], 0.9]; });
const flourish = {
  hero: { eye: [-24, -50, 62], at: [-2.5, -1, 0], fov: 38.5, W: 1100, H: 620, draw: all },
  views: { top: { region, draw: all }, bottom: { region, draw: all }, side: { region: sideRegion, from: "front", draw: all } },
  frames: {
    1: { eye: [0, -11, 14], at: [1.5, 0, 0], fov: 36, draw: (m) => big.sew(m, 0.35, 7, { tail: loose }), arrow: ring(big, 7.6, 0.08, 0.32) },
    2: { eye: [0, -32, 38], at: [2, 0, 0], fov: 38, draw: (m) => big.sew(m, 0.35, 30, { tail: loose }), arrow: ring(big, 31.5, 0.07, 0.2) },
    3: { eye: [3.6, -13, 15], at: [3.6, 0, 0], fov: 38, draw: (m) => scroll(m, oneScroll) },
    4: { eye: [0, -52, 58], at: [0, 0, 0], fov: 38, draw: (m) => { discs(m); joints(m, []); } },
    5: { eye: [12, -22, 26], at: [13.5, 8.5, 0], fov: 34, draw: (m) => { discs(m); scroll(m, scrolls[0]); joints(m, [scrolls[0]]); } },
    6: { eye: [22, -56, 54], at: [0, 0, 0], fov: 50, draw: all },
  },
};
export default flourish;
