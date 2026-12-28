import { bloomRegions, edgeOf, large, LX, petalLines, small, SX } from "@/content/new/bloom";
import { basket, flat, sheet } from "../sheet.mjs";
import { looseEnd, lying, pathOn, seamOn, turnArrow } from "../free.mjs";

const wallOf = (k, x = 0) => sheet({ at: [x, 0], profile: basket(k.base, k.wall, () => 0) });
/** Outside of the wall: x runs clockwise from the back, y up from the rim. */
const on = (k, cx) => (x, y) => { const g = (x * 2 * Math.PI) / (k.petals * k.pitch), r = k.width / 2 - 0.2; return { p: [cx + r * Math.sin(g), r * Math.cos(g), k.high + y], n: [Math.sin(g), Math.cos(g), 0] }; };
const petal = (m, k, x, place) => {
  const l = petalLines(k, x), pts = [];
  l.forEach((r, i) => pts.push(...(i % 2 ? [...r].reverse() : r)));
  pathOn(m, pts, place, "mustard");
  l.slice(1).forEach((r) => seamOn(m, r.map(([a, b]) => [a, b - 0.2]), place));
};
const petals = (m, k, cx, upto = k.petals, edge = 1) => {
  const place = on(k, cx);
  for (let i = 0; i < upto; i++) { const x = (i + 0.5) * k.pitch; petal(m, k, x, place); seamOn(m, [[x - k.lens[0] / 2 + 0.2, 0], [x + k.lens[0] / 2 - 0.2, 0]].flatMap((p, j, l) => (j ? [p] : Array.from({ length: 30 }, (_, q) => [l[0][0] + ((l[1][0] - l[0][0]) * q) / 30, 0]))), place); }
  if (!edge) return;
  const pts = Array.from({ length: k.petals }, (_, i) => edgeOf(k, (i + 0.5) * k.pitch)).flat();
  pathOn(m, [...pts.slice(0, Math.round(pts.length * edge)), ...(edge === 1 ? [pts[0].map((v, j) => (j ? v : v + k.petals * k.pitch))] : [])], place, "mustard");
  for (let i = 0; i < Math.floor(k.petals * edge); i++) seamOn(m, edgeOf({ ...k, a: k.a - 0.2, H: k.H - 0.2 }, (i + 0.5) * k.pitch), place);
};
const whole = (m, k, cx) => { const s = wallOf(k, cx); s.sew(m, 0.35, s.rows + 1); petals(m, k, cx); };
const both = (m) => { whole(m, small, SX); whole(m, large, LX); };
const s = wallOf(small), base = sheet({ profile: flat(small.base) });
const R = bloomRegions;
export default {
  views: { front: { region: R.front, draw: both }, back: { region: R.back, draw: both }, side: { region: R.side, draw: (m) => whole(m, large, 0) }, top: { region: R.top, draw: both }, bottom: { region: R.bottom, draw: both } },
  frames: {
    1: { eye: [0, -11, 14], at: [1.5, 0, 0], fov: 36, draw: (m) => base.sew(m, 0.35, 7, { tail: looseEnd() }), arrow: turnArrow(base, 7.6, 0.08, 0.32) },
    2: { eye: [0, -26, 32], at: [1.5, 0, 0], fov: 36, draw: (m) => base.sew(m, 0.35, 26, { tail: looseEnd() }), arrow: turnArrow(base, 26, 0.07, 0.2) },
    3: { eye: [8, -34, 24], at: [0, 0, 2], fov: 34, draw: (m) => s.sew(m, 0.35, 32.6) },
    4: { eye: [6, 36, 18], at: [0, 0, 4], fov: 34, draw: (m) => s.sew(m, 0.35, 43.5) },
    5: { eye: [6, -44, 24], at: [0, 0, 6.6], fov: 32, draw: (m) => s.sew(m, 0.35, s.rows + 1) },
    6: { eye: [0, -10, 13], at: [0, 2.1, 0], fov: 32, draw: (m) => petal(m, small, 0, lying) },
    7: { eye: [4, 46, 27], at: [0, 0, 9], fov: 34, draw: (m) => { s.sew(m, 0.35, s.rows + 1); petals(m, small, 0, 3, 0); } },
    8: { eye: [4, -46, 27], at: [0, 0, 9], fov: 34, draw: (m) => { s.sew(m, 0.35, s.rows + 1); petals(m, small, 0, 6, 0.6); } },
    9: { eye: [-4, -78, 38], at: [0.2, 0, 11], fov: 32, draw: (m) => { whole(m, small, -12.6); whole(m, large, 13); } },
  },
};
