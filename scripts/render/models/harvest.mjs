import { ABOVE, button, DEPTH, HIGH, harvestBase, harvestRegions, harvestWall, lean, SPAN } from "@/content/new/harvest";
import { basket, flat, moved, ribbon, sheet } from "../sheet.mjs";

const rad = (d) => (d * Math.PI) / 180;
const profile = basket(harvestBase, harvestWall, (n) => rad(lean(n)));
const body = sheet({ profile });
const base = sheet({ profile: flat(harvestBase) });
const disc = sheet({ profile: flat(button) });
/** Radius and height of the wall `d` cm below the rim, measured along the wall. */
const wallAt = (d) => { const q = profile.length - 1 - d / 0.4, i = Math.floor(q), k = q - i, a = profile[i], b = profile[Math.min(profile.length - 1, i + 1)]; return { r: a.r + (b.r - a.r) * k, z: a.z + (b.z - a.z) * k }; };
const rise = ABOVE - SPAN / 2;
const mid = 2 * (DEPTH + rise) + (Math.PI * SPAN) / 2;
/** Handle on the front (side = -1) or the back (1): up the outside of the wall, straight up, over and down again. */
const onWall = (side) => (s, w) => {
  const a = SPAN / 2 + w - 0.8, half = s <= mid / 2, u = half ? s : mid - s, k = half ? -1 : 1;
  const yAt = (d) => { const { r, z } = wallAt(d); return { y: Math.sqrt((r + 0.4) ** 2 - a * a), z }; };
  const top = yAt(0);
  if (u < DEPTH) { const f = yAt(DEPTH - u); return { p: [k * a, side * f.y, f.z], n: [0, side, 0] }; }
  if (u < DEPTH + rise) return { p: [k * a, side * top.y, top.z + u - DEPTH], n: [0, side, 0] };
  const g = ((u - DEPTH - rise) / (SPAN / 2)); // 0 at the start of the bend, half pi on top
  return { p: [k * a * Math.cos(g), side * top.y, top.z + rise + a * Math.sin(g)], n: [0, side, 0] };
};
const lying = (s, w) => { const a = SPAN / 2 + w - 0.8, leg = DEPTH + rise, half = s <= mid / 2, u = half ? s : mid - s, k = half ? -1 : 1; if (u < leg) return { p: [k * a, u - 8, 0.2], n: [0, 0, 1] }; const g = (u - leg) / (SPAN / 2); return { p: [k * a * Math.cos(g), leg - 8 + a * Math.sin(g), 0.2], n: [0, 0, 1] }; };
const handle = (m, place) => ribbon(m, place, { len: mid, rows: 4, cord: "ivory" });
const buttons = (m) => {
  for (const side of [-1, 1]) for (const k of [-1, 1]) {
    // Each button lies flat on the wall, tilted with it, and hides the end of the leg.
    const mid = wallAt(2.2), hi = wallAt(1.2), lo = wallAt(3.2), x = (k * SPAN) / 2;
    const yOf = (q) => Math.sqrt(q.r * q.r - x * x);
    const dy = yOf(hi) - yOf(lo), dz = hi.z - lo.z, l = Math.hypot(dy, dz), u = [dy / l, dz / l], n = [u[1], -u[0]];
    const put = (p, o) => [o * x + p[0], side * (o * (yOf(mid) + 0.62 * n[0]) + p[1] * u[0] + p[2] * n[0]), o * (mid.z + 0.62 * n[1]) + p[1] * u[1] + p[2] * n[1]];
    disc.sew(moved(m, (p) => put(p, 1), (q) => put(q, 0)), 0.35, 6);
  }
};
const basketOnly = (m, to = body.rows + 1) => body.sew(m, 0.35, to);
const all = (m) => { basketOnly(m); handle(m, onWall(-1)); handle(m, onWall(1)); buttons(m); };
const loose = (p) => Array.from({ length: 60 }, (_, i) => { const u = (i + 1) * 0.3; return [p[0] + u, p[1] + 0.12 * u, 0.2 + (p[2] - 0.2) * Math.max(0, 1 - u / 6) ** 2]; });
const ring = (s, q, a, b, up = 0.8) => () => Array.from({ length: 15 }, (_, i) => { const f = s.point(q, a + ((b - a) * i) / 14).p; return [f[0], f[1], f[2] + up]; });
const harvest = {
  hero: { eye: [22, -52, 30], at: [0, 0, 11.6], fov: 34, W: 1100, H: 1000, draw: all },
  views: Object.fromEntries(Object.entries(harvestRegions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -11, 14], at: [1.5, 0, 0], fov: 36, draw: (m) => base.sew(m, 0.35, 7, { tail: loose }), arrow: ring(base, 7.6, 0.08, 0.32) },
    2: { eye: [0, -26, 33], at: [1.5, 0, 0], fov: 33, draw: (m) => base.sew(m, 0.35, 27, { tail: loose }), arrow: ring(base, 27, 0.07, 0.2) },
    3: { eye: [10, -38, 24], at: [0, 0, 1.5], fov: 36, draw: (m) => basketOnly(m, 35.5) },
    4: { eye: [10, -44, 26], at: [0, 0, 4], fov: 37, draw: (m) => basketOnly(m, 55.5), arrow: ring(body, 55, 0.42, 0.6, 1) },
    5: { eye: [10, -46, 28], at: [0, 0, 6.2], fov: 37, draw: (m) => basketOnly(m) },
    6: { eye: [0, -22, 27], at: [0, 0.4, 0], fov: 35, draw: (m) => handle(m, lying) },
    7: { eye: [8, -52, 26], at: [0, -8, HIGH + 1.6], fov: 34, draw: (m) => { basketOnly(m); handle(m, onWall(-1)); } },
    8: { eye: [-24, -50, 26], at: [0, 0, 11.4], fov: 36, draw: all },
  },
};
export default harvest;
