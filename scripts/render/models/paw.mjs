import { pad, part, region, row1, row2, sideRegion, toe, toes, toeTouch } from "@/content/new/paw";
import { flat, sheet } from "../sheet.mjs";

const big = sheet({ straight: pad.straight, profile: flat(pad) });
const small = toes.map((t) => sheet({ straight: toe.straight, profile: flat(toe), at: t.at, rot: (t.deg * Math.PI) / 180 }));
const one = sheet({ straight: toe.straight, profile: flat(toe) });
const full = (s, m) => s.sew(m, 0.76, s.rows + 1);
const seam = (m, c, g, len) => { const n = Math.round(len / 0.11); m.thread(Array.from({ length: n }, (_, i) => { const s = (i / n - 0.5) * len, q = i % 2 ? 0.2 : -0.2; return [c[0] + Math.cos(g) * q - Math.sin(g) * s, c[1] + Math.sin(g) * q + Math.cos(g) * s, 0.42]; }), 0.028); };
const joints = (m) => {
  for (const t of toes) seam(m, t.touch, t.dir, 1.8);
  toeTouch.forEach((p, i) => seam(m, p, Math.atan2(toes[i + 1].inner[1] - toes[i].inner[1], toes[i + 1].inner[0] - toes[i].inner[0]), 1.5));
};
/** Zigzag along a line on both faces. The line runs beside the cord, over the groove. */
const zigzag = (m, p, side) => {
  for (const z of [0.405, -0.005]) {
    const out = []; let k = 0, left = 0;
    for (let i = 1; i < p.length; i++) {
      const dx = p[i][0] - p[i - 1][0], dy = p[i][1] - p[i - 1][1], l = Math.hypot(dx, dy);
      if (!l) continue;
      for (left += l; left > 0.11; left -= 0.11) { const g = side + (k++ % 2 ? 0.12 : -0.12); out.push([p[i][0] + (dy / l) * g, p[i][1] - (dx / l) * g, z]); }
    }
    m.thread(out);
  }
};
const lay = (m, p, tail) => {
  const pts = [...p];
  if (tail) { const [a, b] = p.slice(-2), l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let i = 1; i < 60; i++) pts.push([b[0] + ((b[0] - a[0]) / l) * i * 0.3, b[1] + ((b[1] - a[1]) / l) * i * 0.3]); }
  m.cord(pts.map(([x, y]) => ({ p: [x, y, 0.2], n: [0, 0, 1] })), "ivory");
  zigzag(m, p, 0.2);
};
const body = (m) => { full(big, m); for (const s of small) full(s, m); joints(m); };
const all = (m) => { body(m); lay(m, row1); lay(m, row2); };
const loose = (p) => Array.from({ length: 60 }, (_, i) => [p[0] + (i + 1) * 0.3, p[1] + 0.036 * i, 0.2]);
const ring = (s, q, a, b) => () => Array.from({ length: 15 }, (_, i) => { const f = s.point(q, a + ((b - a) * i) / 14).p; return [f[0], f[1], 0.9]; });
const paw = {
  hero: { eye: [-16, -44, 58], at: [0, 5.2, 0], fov: 38, W: 1100, H: 900, draw: all },
  views: { top: { region, draw: all }, bottom: { region, draw: all }, side: { region: sideRegion, from: "front", draw: all } },
  frames: {
    1: { eye: [0, -14, 17], at: [2, 0, 0], fov: 38, draw: (m) => big.sew(m, 0.76, 2.02, { threads: false, tail: loose }) },
    2: { eye: [0, -36, 42], at: [2, 0, 0], fov: 40, draw: (m) => big.sew(m, 0.76, 28, { tail: loose }), arrow: ring(big, 29.5, 0.08, 0.2) },
    3: { eye: [0, -15, 17], at: [0, 0, 0], fov: 40, draw: (m) => full(one, m) },
    4: { eye: [0, -38, 56], at: [0, 6, 0], fov: 44, draw: body },
    5: { eye: [-22, -26, 40], at: [-8, 8, 0], fov: 44, draw: (m) => { body(m); lay(m, part(row1, 0.42), true); } },
    6: { eye: [-4, -34, 24], at: [0, -13, 0], fov: 32, draw: (m) => { body(m); lay(m, row1); lay(m, part(row2, 0.996)); } },
    7: { eye: [18, -44, 52], at: [0, 5.6, 0], fov: 45, draw: all },
  },
};
export default paw;
