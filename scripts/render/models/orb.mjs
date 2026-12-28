import { arch, HIGH, lean, lid, LOOP, orbBase, orbRegions, orbWall } from "@/content/new/orb";
import { basket, flat, ribbon, sheet } from "../sheet.mjs";

const rad = (d) => (d * Math.PI) / 180;
const body = sheet({ profile: basket(orbBase, orbWall, (n) => rad(lean(n))) });
const base = sheet({ profile: flat(orbBase) });
const lidAt = (z, at = [0, 0]) => sheet({ at, profile: flat(lid).map((p) => ({ ...p, z: p.z + z })) });
const seat = LOOP.gap / 2;
/** The loop stands along x: flat foot, arc, flat foot. */
const loopAt = (z, at = [0, 0]) => (s, w) => {
  const free = LOOP.len - 2 * LOOP.foot, y = at[1] + w - 0.8;
  if (s < LOOP.foot) return { p: [at[0] - seat - LOOP.foot + s, y, z + 0.2], n: [0, 0, 1] };
  if (s > LOOP.len - LOOP.foot) return { p: [at[0] + seat + s - LOOP.len + LOOP.foot, y, z + 0.2], n: [0, 0, 1] };
  const a = -arch.half + ((s - LOOP.foot) / free) * 2 * arch.half;
  return { p: [at[0] + arch.r * Math.sin(a), y, z + 0.2 + arch.r * (Math.cos(a) - Math.cos(arch.half))], n: [Math.sin(a), 0, Math.cos(a)] };
};
const loop = (m, z, at) => ribbon(m, loopAt(z, at), { len: LOOP.len, rows: LOOP.rows, cord: "mustard" });
const basketOnly = (m, to = body.rows + 1) => body.sew(m, 0.35, to);
const withLid = (m, z, at) => { const l = lidAt(z, at); l.sew(m, 0.35, l.rows + 1); loop(m, z + 0.4, at); };
const all = (m) => { basketOnly(m); withLid(m, HIGH); };
const loose = (p) => Array.from({ length: 60 }, (_, i) => { const u = (i + 1) * 0.3; return [p[0] + u, p[1] + 0.12 * u, 0.2 + (p[2] - 0.2) * Math.max(0, 1 - u / 6) ** 2]; });
const ring = (s, q, a, b, up = 0.8) => () => Array.from({ length: 15 }, (_, i) => { const f = s.point(q, a + ((b - a) * i) / 14).p; return [f[0], f[1], f[2] + up]; });
const L = lidAt(0);
const orb = {
  hero: { eye: [13, -50, 34], at: [0, 0, 10.4], fov: 35, W: 1100, H: 1000, draw: all },
  views: Object.fromEntries(Object.entries(orbRegions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -11, 14], at: [1.5, 0, 0], fov: 36, draw: (m) => base.sew(m, 0.35, 7, { tail: loose }), arrow: ring(base, 7.6, 0.08, 0.32) },
    2: { eye: [0, -24, 30], at: [1.5, 0, 0], fov: 31, draw: (m) => base.sew(m, 0.35, 23, { tail: loose }), arrow: ring(base, 23, 0.07, 0.2) },
    3: { eye: [10, -36, 22], at: [0, 0, 1.5], fov: 37, draw: (m) => basketOnly(m, 31.5) },
    4: { eye: [10, -44, 26], at: [0, 0, 5], fov: 37, draw: (m) => basketOnly(m, 51.5), arrow: ring(body, 51, 0.42, 0.6, 1) },
    5: { eye: [10, -48, 30], at: [0, 0, 8.4], fov: 37, draw: (m) => basketOnly(m) },
    6: { eye: [0, -30, 40], at: [0, 0, 0], fov: 30, draw: (m) => L.sew(m, 0.35, L.rows + 1) },
    7: { eye: [8, -26, 20], at: [0, 0, 1], fov: 38, draw: (m) => withLid(m, 0) },
    8: { eye: [6, -66, 40], at: [12.5, 0, 6.5], fov: 33, draw: (m) => { basketOnly(m); withLid(m, 0, [27.5, -3]); } },
  },
};
export default orb;
