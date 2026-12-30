import { COIL, crossings, loopLine, ringLine, WIDE } from "@/content/new/lattice";
import { band } from "@/content/new/paths";
import { flat, sheet } from "../sheet.mjs";

const coil = sheet({ profile: flat(COIL) });
const len = (p) => p.reduce((t, q, i) => (i ? t + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0);
const NL = loopLine.length - 1, NR = ringLine.length - 1, LL = len(loopLine), LR = len(ringLine);
const tops = { loop: crossings.filter((c) => c.over).map((c) => c.i / NL), ring: crossings.filter((c) => c.ring !== undefined && !c.over).map((c) => c.ring / 360) };
const rise = (list, t, L) => { let h = 0; for (const c of list) { let d = Math.abs(t - c); d = Math.min(d, 1 - d) * L; const k = Math.max(0, Math.min(1, (3 - d) / 1.7)); h = Math.max(h, k * k * (3 - 2 * k)); } return 0.2 + 0.43 * h; };
const lay = (m, line, n, list, L, share = 1) => {
  const N = line.length - 1, end = Math.round(N * share), step = Math.max(1, Math.round((0.3 / L) * N));
  for (const p of band(line, WIDE, true).slice(0, n)) { const pts = []; for (let i = 0; i <= end; i += step) pts.push({ p: [p[i][0], p[i][1], rise(list, i / N, L)], n: [0, 0, 1] }); if (share === 1) pts.push(pts[0]); m.cord(pts, "jute"); }
};
const loops = (m, n, share) => lay(m, loopLine, n, tops.loop, LL, share), ring = (m, n, share) => lay(m, ringLine, n, tops.ring, LR, share);
const middle = (m) => { coil.sew(m, 1, 7); for (let i = 0; i < 26; i++) { const a = (i / 26) * 2 * Math.PI; m.cord(Array.from({ length: 13 }, (_, k) => { const g = (k / 12) * 2 * Math.PI, r = 1.6 - 0.42 * Math.cos(g), z = 0.24 + 0.36 * Math.sin(g), b = a + 0.12 * (k / 12); return { p: [r * Math.cos(b), r * Math.sin(b), Math.max(0.06, z)], n: [-Math.cos(b) * Math.cos(g), -Math.sin(b) * Math.cos(g), Math.sin(g)] }; }), "jute"); } };
const eye = [0, -26, 36], at = [0, 0, 0];
export default {
  views: {},
  frames: {
    1: { eye: [0, -9, 11], at: [0, 0, 0], fov: 40, draw: middle },
    2: { eye, at, fov: 40, draw: (m) => loops(m, 1) },
    3: { eye, at, fov: 40, draw: (m) => loops(m, WIDE) },
    4: { eye, at, fov: 40, draw: (m) => { loops(m, WIDE); ring(m, 1, 0.8); } },
    5: { eye, at, fov: 40, draw: (m) => { middle(m); loops(m, WIDE); ring(m, WIDE); } },
  },
};
