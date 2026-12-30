import { cradleBase, cradleRegions, cradleWall, disc, DOWN, HANDLE, LEAN } from "@/content/new/cradle";
import { upright } from "@/content/new/paths";
import { basket, flat, sheet } from "../sheet.mjs";
import { looseEnd, lying, pathOn, seamOn, turnArrow } from "../free.mjs";
import { dense, onWall, stuck } from "../wall.mjs";

const profile = basket(cradleBase, cradleWall, () => (LEAN * Math.PI) / 180), straight = cradleBase.straight;
const body = sheet({ straight, profile }), base = sheet({ straight, profile: flat(cradleBase) }), coin = sheet({ straight: disc.straight, profile: flat(disc) });
const wall = (m, to = body.rows + 1) => body.sew(m, 0.35, to);
const ring = (m, side) => {
  const f = onWall(profile, straight, side), put = (x, y) => f(x, DOWN - y, 0.42);
  for (let n = 1; n <= HANDLE.rows; n++) { m.cord(dense([...upright(HANDLE, n), upright(HANDLE, n)[0]]).map(([x, y]) => put(x, y)), HANDLE.cord); if (n > 1) seamOn(m, dense([...upright(HANDLE, n - 0.5), upright(HANDLE, n - 0.5)[0]]), put); }
  // Four turns of cord round each leg, just below the rim.
  for (const k of [-1, 1]) for (let i = 0; i < 4; i++) m.cord(Array.from({ length: 13 }, (_, q) => f(k * (HANDLE.open - 0.25 + (q / 12) * 2.9), 0.5 + i * 0.4, 0.42 + 0.36 * Math.sqrt(Math.max(0, 1 - ((q - 6) / 6) ** 8)))), HANDLE.cord);
};
const pinned = (m) => { const f = onWall(profile, straight, -1); stuck(coin, m, (x, y, o) => f(x, DOWN - y, 0.42 + o), 10); };
const all = (m) => { wall(m); pinned(m); ring(m, -1); ring(m, 1); };
const flatRing = (m) => { const put = (x, y) => lying(y - HANDLE.straight / 2, x); for (let n = 1; n <= HANDLE.rows; n++) { pathOn(m, dense([...upright(HANDLE, n), upright(HANDLE, n)[0]]), put, HANDLE.cord); if (n > 1) seamOn(m, dense([...upright(HANDLE, n - 0.5), upright(HANDLE, n - 0.5)[0]]), put); } };
const n0 = cradleBase.turns;
export default {
  views: Object.fromEntries(Object.entries(cradleRegions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -20, 24], at: [2, 0, 0], fov: 38, draw: (m) => base.sew(m, 0.35, 3, { tail: looseEnd() }), arrow: turnArrow(base, 3.6, 0.03, 0.2) },
    2: { eye: [0, -26, 32], at: [2, 0, 0], fov: 36, draw: (m) => base.sew(m, 0.35, n0, { tail: looseEnd() }), arrow: turnArrow(base, n0 + 0.6, 0.02, 0.14) },
    3: { eye: [10, -44, 28], at: [0, 0, 4], fov: 36, draw: (m) => wall(m, n0 - 1 + 26.6) },
    4: { eye: [10, -52, 28], at: [0, 0, 9.4], fov: 37, draw: (m) => wall(m) },
    5: { eye: [0, -24, 28], at: [0, 0, 0], fov: 42, draw: flatRing },
    6: { eye: [4, -50, 26], at: [0, -8, 15], fov: 40, draw: (m) => { wall(m); pinned(m); ring(m, -1); } },
    7: { eye: [14, -64, 34], at: [0, 0, 15.6], fov: 38, draw: all },
  },
};
