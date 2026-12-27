import { havenBase, havenWall, LEAN } from "@/content/new/haven";
import { basketRegions } from "@/content/new/spec";
import { basket, flat, sheet } from "../sheet.mjs";

const lean = (LEAN * Math.PI) / 180;
const body = sheet({ straight: 12, profile: basket(havenBase, havenWall, () => lean) });
const base = sheet({ straight: 12, profile: flat(havenBase) });
// Rows 1 to 20 are the base; rows 21 to 39 are wall rows 2 to 20.
const all = (m) => body.sew(m, 0.76, body.rows + 1);
const R = basketRegions(havenBase, havenWall);
/** Loose cord that still comes from the right-hand side. */
const loose = (p, dir = [1, 0]) => Array.from({ length: 60 }, (_, i) => { const u = (i + 1) * 0.3; return [p[0] + dir[0] * u, p[1] + dir[1] * u, 0.2 + (p[2] - 0.2) * Math.max(0, 1 - u / 6) ** 2]; });
const along = (s, q, a, b, up = 0.7) => Array.from({ length: 15 }, (_, i) => { const f = s.point(q, a + ((b - a) * i) / 14); return f.p.map((v, k) => v + (k === 2 ? up : 0)); });
const haven = {
  hero: { eye: [14, -46, 34], at: [0, 0.5, 2.5], fov: 33, W: 1100, H: 900, draw: all },
  views: Object.fromEntries(Object.entries(R).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -17, 20], at: [2, 0, 0], fov: 38, draw: (m) => base.sew(m, 0.76, 2.02, { threads: false, tail: (p) => loose(p, [1, 0.12]) }) },
    2: { eye: [0, -18, 22], at: [2, 0, 0], fov: 38, draw: (m) => base.sew(m, 0.76, 5.04, { tail: (p) => loose(p, [1, 0.12]) }), arrow: () => along(base, 5.6, 0.1, 0.32) },
    3: { eye: [0, -30, 34], at: [2, 0, 0], fov: 39, draw: (m) => base.sew(m, 0.76, 21, { tail: (p) => loose(p, [1, 0.12]) }), arrow: () => along(base, 20, 0.1, 0.22, 1) },
    4: { eye: [9, 34, 20], at: [0, 2, 0], fov: 38, draw: (m) => body.sew(m, 0.76, 22.6) },
    5: { eye: [-6, 40, 17], at: [0, 9, 5.4], fov: 22, draw: (m) => body.sew(m, 0.76, 37.4) },
    6: { eye: [16, -44, 28], at: [0, 0, 2.5], fov: 36, draw: (m) => body.sew(m, 0.76, 39.4), arrow: () => along(body, 39, 0.42, 0.62, 1) },
    7: { eye: [-9, 34, 22], at: [0, 9, 6.6], fov: 19, draw: all },
    8: { eye: [-22, -40, 26], at: [0, 0, 3], fov: 36, draw: all },
  },
};
export default haven;
