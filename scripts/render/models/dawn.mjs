import { dawnWall, HIGH, OPEN, roof, STRAIGHT } from "@/content/new/dawn";
import { basketRegions } from "@/content/new/spec";
import { basket, flat, sheet } from "../sheet.mjs";

const profile = basket(roof, dawnWall, () => 0);
// Sewn with the roof on the table, used the other way up.
const work = sheet({ straight: STRAIGHT, profile });
const done = sheet({ straight: STRAIGHT, profile, over: HIGH });
const top = sheet({ straight: STRAIGHT, profile: flat(roof) });
const all = (m) => done.sew(m, 1, done.rows + 1);
const R = basketRegions(roof, dawnWall);
const loose = (p) => Array.from({ length: 60 }, (_, i) => { const u = (i + 1) * 0.3; return [p[0] + u, p[1] + 0.12 * u, 0.2 + (p[2] - 0.2) * Math.max(0, 1 - u / 6) ** 2]; });
const along = (s, q, a, b, up = 0.8) => () => Array.from({ length: 15 }, (_, i) => { const f = s.point(q, a + ((b - a) * i) / 14).p; return [f[0], f[1], f[2] + up]; });
const r = 18 * 0.4 + OPEN;
const dawn = {
  hero: { eye: [15, -44, 32], at: [0, 0.4, 3.6], fov: 29, W: 1100, H: 900, draw: all },
  views: Object.fromEntries(Object.entries(R).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -18, 22], at: [1.5, 0, 0], fov: 34, draw: (m) => top.sew(m, 1, 3.02, { threads: false, tail: loose }) },
    2: { eye: [0, -20, 26], at: [1.5, 0, 0], fov: 32, draw: (m) => top.sew(m, 1, 7.02, { tail: loose }), arrow: along(top, 7.6, 0.08, 0.26) },
    3: { eye: [0, -30, 38], at: [1, 0, 0], fov: 34, draw: (m) => top.sew(m, 1, 19, { tail: loose }), arrow: along(top, 18, 0.1, 0.22, 1) },
    4: { eye: [9, 36, 21], at: [0, 2, 0], fov: 33, draw: (m) => work.sew(m, 1, 20.6) },
    5: { eye: [-7, 42, 15], at: [0, r, 5], fov: 25, draw: (m) => work.sew(m, 1, 31.4) },
    6: { eye: [16, -46, 32], at: [0, 0, 4], fov: 31, draw: (m) => work.sew(m, 1, work.rows + 1) },
    7: { eye: [-9, 36, 24], at: [0, r, 9], fov: 20, draw: (m) => work.sew(m, 1, work.rows + 1) },
    8: { eye: [-20, -42, 34], at: [0, 0, 3.6], fov: 30, draw: all },
  },
};
export default dawn;
