import { DISC, disc, floor, FOOT, LEAN, pairLink, rosetteRegions, UP } from "@/content/new/rosette";
import { flat, moved, sheet } from "../sheet.mjs";
import { handOn, looseEnd, lying, pathOn, turnArrow } from "../free.mjs";

const rad = (d) => (d * Math.PI) / 180, s = Math.sin(rad(LEAN)), c = Math.cos(rad(LEAN));
const base = sheet({ profile: flat(floor) });
const full = (m) => base.sew(m, 0.35, floor.turns + 1);
/** Disc i stands on the edge. x runs to the right seen from inside, y up its face, z towards the middle. */
const stand = (i) => {
  const g = rad(90 - 22.5 - i * 45), o = [Math.cos(g), Math.sin(g)], t = [Math.sin(g), -Math.cos(g)];
  const at = (x, y, z) => { const v = y + UP, r = FOOT + v * s - z * c; return [o[0] * r + t[0] * x, o[1] * r + t[1] * x, 0.2 + v * c + z * s]; };
  return { at, f: (p) => at(p[0], p[1], p[2] - 0.2), g: (n) => { const r = n[1] * s - n[2] * c; return [o[0] * r + t[0] * n[0], o[1] * r + t[1] * n[0], n[1] * c + n[2] * s]; } };
};
const A = (end) => sheet({ profile: flat(disc), rot: rad(end - 90) });
const coilOn = (m, i) => { const q = stand(i); A(i % 2 ? 220 : 40).sew(moved(m, q.f, q.g), 0.35, 14); };
const linkOn = (m, i) => {
  const a = stand(i), b = stand(i + 1), n = pairLink.length;
  m.cord(pairLink.map(([x, y], j) => { const k = j / (n - 1), p = a.at(x + DISC / 2, y, 0.02), q = b.at(x - DISC / 2, y, 0.02), w = k * k * (3 - 2 * k); return { p: p.map((v, h) => v + (q[h] - v) * w), n: a.g([0, 0, 1]) }; }), "ivory");
};
const feet = (m, i) => { const q = stand(i); handOn(m, Array.from({ length: 9 }, (_, k) => { const x = -1.8 + 0.45 * k; return [q.at(x, -UP + 0.25, 0.23), q.at(x + 0.05, -UP - 0.02, 0.62).map((v, j) => (j === 2 ? 0.42 : v))]; })); };
const discs = (m, upto) => { for (let i = 0; i < upto; i++) { coilOn(m, i); feet(m, i); if (!(i % 2)) linkOn(m, i); } };
const all = (m) => { full(m); discs(m, 8); };
const R = rosetteRegions;
const flatPair = (m, second) => {
  sheet({ profile: flat(disc), at: [-DISC / 2, 0], rot: rad(-50) }).sew(m, 0.35, 14);
  if (second) { sheet({ profile: flat(disc), at: [DISC / 2, 0], rot: rad(130) }).sew(m, 0.35, 14); pathOn(m, pairLink, lying, "ivory"); }
  else pathOn(m, [...pairLink.slice(0, 10), [0.5, -2.4], [1.6, -3.9], [4, -4.6], [16, -4.9]], lying, "ivory");
};
export default {
  views: Object.fromEntries(Object.entries(R).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -11, 14], at: [1.5, 0, 0], fov: 36, draw: (m) => base.sew(m, 0.35, 7, { tail: looseEnd() }), arrow: turnArrow(base, 7.6, 0.08, 0.32) },
    2: { eye: [0, -28, 34], at: [1.5, 0, 0], fov: 36, draw: (m) => base.sew(m, 0.35, 29, { tail: looseEnd() }), arrow: turnArrow(base, 29, 0.07, 0.2) },
    3: { eye: [0, -20, 24], at: [0, 0, 0], fov: 40, draw: (m) => flatPair(m, false) },
    4: { eye: [0, -22, 26], at: [0, 0, 0], fov: 38, draw: (m) => flatPair(m, true) },
    5: { eye: [-6, -38, 30], at: [0, 2, 2], fov: 38, draw: (m) => { full(m); discs(m, 2); } },
    6: { eye: [4, -46, 34], at: [0, 0, 3], fov: 36, draw: all },
    7: { eye: [-14, -40, 42], at: [0, 0, 2.6], fov: 36, draw: all },
  },
};
