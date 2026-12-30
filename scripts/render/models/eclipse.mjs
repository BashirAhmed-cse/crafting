import { BELOW, big, DOWN, eclipseBase, eclipseRegions, eclipseWall, HANDLE, LEAN, small } from "@/content/new/eclipse";
import { upright } from "@/content/new/paths";
import { basket, flat, sheet } from "../sheet.mjs";
import { looseEnd, lying, pathOn, seamOn, turnArrow } from "../free.mjs";
import { dense, onWall, stuck } from "../wall.mjs";

const profile = basket(eclipseBase, eclipseWall, () => (LEAN * Math.PI) / 180), straight = eclipseBase.straight;
const body = sheet({ straight, profile }), base = sheet({ straight, profile: flat(eclipseBase) }), B = sheet({ profile: flat(big) }), S = sheet({ profile: flat(small) });
const wall = (m, to = body.rows + 1) => body.sew(m, 0.35, to);
const ring = (m, side) => { const f = onWall(profile, straight, side), put = (x, y) => f(x, DOWN - y, 0.42); for (let n = 1; n <= HANDLE.rows; n++) { m.cord(dense([...upright(HANDLE, n), upright(HANDLE, n)[0]]).map(([x, y]) => put(x, y)), HANDLE.cord); if (n > 1) seamOn(m, dense([...upright(HANDLE, n - 0.5), upright(HANDLE, n - 0.5)[0]]), put); } };
const discs = (m) => { const f = onWall(profile, straight, -1); stuck(B, m, (x, y, o) => f(x, DOWN - y, 0.42 + o), 14); stuck(S, m, (x, y, o) => f(x, BELOW - y, 0.42 + o), 12); };
const all = (m) => { wall(m); discs(m); ring(m, -1); ring(m, 1); };
const flatRing = (m) => { const put = (x, y) => lying(y - HANDLE.straight / 2, x); for (let n = 1; n <= HANDLE.rows; n++) { pathOn(m, dense([...upright(HANDLE, n), upright(HANDLE, n)[0]]), put, HANDLE.cord); if (n > 1) seamOn(m, dense([...upright(HANDLE, n - 0.5), upright(HANDLE, n - 0.5)[0]]), put); } };
const n0 = eclipseBase.turns;
export default {
  views: Object.fromEntries(Object.entries(eclipseRegions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -20, 24], at: [2, 0, 0], fov: 40, draw: (m) => base.sew(m, 0.35, 3, { tail: looseEnd() }), arrow: turnArrow(base, 3.6, 0.03, 0.2) },
    2: { eye: [0, -26, 32], at: [2, 0, 0], fov: 38, draw: (m) => base.sew(m, 0.35, n0, { tail: looseEnd() }), arrow: turnArrow(base, n0 + 0.6, 0.02, 0.14) },
    3: { eye: [12, -56, 34], at: [0, 0, 7], fov: 36, draw: (m) => wall(m, n0 - 1 + 48.6) },
    4: { eye: [12, -64, 34], at: [0, 0, 12], fov: 38, draw: (m) => wall(m) },
    5: { eye: [2, -15, 18], at: [1.6, 0, 0], fov: 38, draw: (m) => B.sew(m, 0.35, 13, { tail: looseEnd() }) },
    6: { eye: [0, -36, 42], at: [0, 0, 0], fov: 44, draw: flatRing },
    7: { eye: [5, -62, 30], at: [0, -8, 18], fov: 40, draw: (m) => { wall(m); discs(m); ring(m, -1); } },
    8: { eye: [14, -96, 44], at: [0, 0, 30], fov: 42, draw: all },
  },
};
