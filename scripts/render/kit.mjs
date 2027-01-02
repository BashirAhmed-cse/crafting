/** Pictures of the cotton products of January 2027 that have a base, one wall and two U handles. */
import { archCord, archOf, archPath, archRows, handRow } from "@/content/new/cot";
import { DARK } from "./engine.mjs";
import { basket, flat, ribbon, sheet } from "./sheet.mjs";
import { looseEnd, lying, pathOn, seamOn, turnArrow } from "./free.mjs";
import { dense, onWall, ovalAt, stuck } from "./wall.mjs";

export const rad = (d) => (d * Math.PI) / 180;
/** A wall whose mouth is pressed flat, `depth` from front to back. The way round each row stays the same. */
export const press = (profile, base, depth) => profile.map((q, i) => {
  const k = (i - base.turns + 1) / (profile.length - base.turns); if (k <= 0) return { ...q, s: base.straight };
  const f = k * k * (3 - 2 * k), r = q.r + (depth / 2 - 0.2 - q.r) * f; return { ...q, r, s: base.straight + Math.PI * (q.r - r) };
});
export const pieces = (base, wall, lean = () => 0, depth = 0) => {
  const plain = basket(base, wall, (n) => rad(lean(n))), straight = base.straight, profile = depth ? press(plain, base, depth) : plain, from = straight ? 0.76 : 0.35;
  const body = sheet({ straight, profile }), floor = sheet({ straight, profile: flat(base) });
  const front = onWall(profile, straight, -1), back = onWall(profile, straight, 1), ring = onWall(profile, 0, -1), s = straight / 2;
  const turned = (k) => (x, d, out) => { const q = ring(x, d, out); return { p: [-q.p[1] * k + k * s, q.p[0] * k, q.p[2]], n: [-q.n[1] * k, q.n[0] * k, q.n[2]] }; };
  return { straight, profile, body, floor, front, back, right: turned(1), left: turned(-1), from, sew: (m, to = body.rows + 1, o) => body.sew(m, from, to, o), lay: (m, to = floor.rows + 1, o) => floor.sew(m, from, to, o), at: (n) => base.turns - 1 + n };
};
/** One U handle on a place given by onWall: x along the wall, d below the rim. */
export const hand = (m, h, put, out = 0.42) => {
  const f = (x, y) => put(x, -y, out);
  for (let k = 1; k <= h.rows; k++) { pathOn(m, dense(handRow(h, k)), f, h.cord); if (k > 1) seamOn(m, dense(handRow(h, k - 0.5)), f, { dark: DARK.has(h.cord) }); }
  // The box of stitches at each foot.
  const w = h.rows * 0.2 - 0.1, top = Math.min(h.depth - 0.3, 3.5) - h.depth;
  for (const e of [-1, 1]) { const c = (e * h.span) / 2, a = c - w, b = c + w, y = -h.depth + 0.3; seamOn(m, dense([[a, y], [b, y], [b, top], [a, top], [a, y], [b, top]]), (x, v) => put(x, -v, out + 0.03), { sides: [1], dark: DARK.has(h.cord) }); }
};
export const handFlat = (m, h) => { const f = (x, y) => lying(x, y - (h.above - h.depth) / 2); for (let k = 1; k <= h.rows; k++) { pathOn(m, dense(handRow(h, k)), f, h.cord); if (k > 1) seamOn(m, dense(handRow(h, k - 0.5)), f, { dark: DARK.has(h.cord) }); } };
/** Camera far enough for a thing of this size. */
export const look = (size, { from = [0.25, -1, 0.62], at = [0, 0, 0], fov = 36, fill = 1 } = {}) => { const l = Math.hypot(...from), d = (size * 0.5) / Math.tan(rad(fov / 2)) / fill; return { eye: from.map((v, i) => at[i] + (v / l) * d), at, fov }; };
export const spin = (s, q, a = 0.08, b = 0.24) => turnArrow(s, q, a, b);
export { looseEnd };
/** Frames 1 to 5: first turns, whole base, the rise, the wall at row `mid`, the finished wall. */
export const buildFrames = (p, base, wall, size, high, mid) => ({
  1: { ...look(base.straight + 9, { from: [0, -1, 1.1], at: [1, 0, 0] }), draw: (m) => p.lay(m, 5, { tail: looseEnd() }), arrow: spin(p.floor, 5.6) },
  2: { ...look(size * 0.92, { from: [0, -1, 1.15], at: [1, 0, 0] }), draw: (m) => p.lay(m, undefined, { tail: looseEnd() }), arrow: spin(p.floor, base.turns + 0.6, 0.03, 0.15) },
  3: { ...look(size, { from: [0.3, 1, 0.7] }), draw: (m) => p.sew(m, p.at(4) + 0.6) },
  4: { ...look(Math.max(size, high * 0.8), { from: [0.25, 1, 0.55], at: [0, 0, high * 0.35] }), draw: (m) => p.sew(m, p.at(mid) + 0.4) },
  5: { ...look(Math.max(size, high * 1.1), { at: [0, 0, high * 0.45] }), draw: (m) => p.sew(m) },
});
/** A lid with an edge, turned over so its flat side is at height `top`. */
export const cap = (base, wall, top, at = [0, 0]) => { const s = sheet({ straight: base.straight, profile: basket(base, wall, () => 0), over: top, at }); return (m) => s.sew(m, base.straight ? 0.76 : 0.35, s.rows + 1); };
/** A carrying strap standing on a flat place at height z. */
export const strapOn = (m, s, z, at = [0, 0]) => {
  const a = archOf(s), free = s.len - 2 * s.foot, k = s.gap / 2;
  ribbon(m, (u, w) => {
    const y = at[1] + w - s.rows * 0.2;
    if (u < s.foot) return { p: [at[0] - k - s.foot + u, y, z + 0.2], n: [0, 0, 1] };
    if (u > s.len - s.foot) return { p: [at[0] + k + u - s.len + s.foot, y, z + 0.2], n: [0, 0, 1] };
    const t = -a.half + ((u - s.foot) / free) * 2 * a.half;
    return { p: [at[0] + a.r * Math.sin(t), y, z + 0.2 + a.r * (Math.cos(t) - Math.cos(a.half))], n: [Math.sin(t), 0, Math.cos(t)] };
  }, { len: s.len, rows: s.rows, cord: s.cord });
};
/** A whole basket or a flat coil somewhere else on the table. */
export const body = (base, wall, at = [0, 0], lean = 0) => { const s = sheet({ straight: base.straight, at, profile: wall ? basket(base, wall, () => rad(lean)) : flat(base) }); return (m, to = s.rows + 1, o) => s.sew(m, base.straight ? 0.76 : 0.35, to, o); };
export const stripFlat = (m, s, at = [0, 0]) => ribbon(m, (u, w) => ({ p: [at[0] + u - s.len / 2, at[1] + w - s.rows * 0.2, 0.2], n: [0, 0, 1] }), { len: s.len, rows: s.rows, cord: s.cord });
/** A flat coil, long side front to back, that starts `tail` cm down the back, goes over the mouth and hangs down the front. */
export const overMouth = (m, p, coil, tail, long, lift = 0.5) => {
  const a = p.back(0, 0, 0.42).p, b = p.front(0, 0, 0.42).p, gap = Math.abs(a[1] - b[1]);
  stuck(sheet({ straight: coil.straight, profile: flat(coil) }), m, (x, y) => {
    const u = x + long / 2;
    if (u < tail) return p.back(-y, tail - u, 0.42);
    if (u > tail + gap) return p.front(y, u - tail - gap, 0.42);
    const k = (u - tail) / gap; return { p: [y, a[1] + (b[1] - a[1]) * k, a[2] + 0.3 + lift * Math.sin(Math.PI * k)], n: [0, 0, 1] };
  }, coil.turns + 1);
  return gap;
};
/** A small coil sewn on the wall at x, d. */
export const onFront = (m, put, coil, x, d, out = 0.42) => stuck(sheet({ straight: coil.straight, profile: flat(coil) }), m, (u, v) => put(x + u, d - v, out), coil.turns + 1);
/** An arch panel laid on something: `f(x, y)` gives the place of a point of the flat panel. */
export const archOn = (m, a, f, upTo = archRows(a)) => { for (let k = 1; k <= upTo; k++) { pathOn(m, dense(archPath(a, k)), f, archCord(a, k)); if (k > 1) seamOn(m, dense(archPath(a, k - 0.5)), f, { dark: DARK.has(archCord(a, k)) }); } };
/** The same place, moved over the table. */
export const shifted = (put, at) => (x, d, out) => { const q = put(x, d, out); return { p: [q.p[0] + at[0], q.p[1] + at[1], q.p[2]], n: q.n }; };
/** A tassel hanging from a point: a small head, a wrapped neck and loose strands. `n` points away from the wall. */
export const tassel = (m, p, n, long, cord) => {
  const s = [-n[1], n[0], 0], at = (a, b, z) => [0, 1, 2].map((i) => p[i] + n[i] * a + s[i] * b + (i === 2 ? z : 0));
  for (let k = 0; k < 3; k++) { const z = -0.25 - 0.3 * k, r = [0.34, 0.5, 0.36][k]; m.cord(Array.from({ length: 19 }, (_, i) => { const t = (i / 18) * 2 * Math.PI; return { p: at(0.62 + r * Math.cos(t), r * Math.sin(t), z), n: [n[0], n[1], 0] }; }), cord, 0.17); }
  for (let k = 0; k < 26; k++) { const t = k * 2.4, r = 0.5 * Math.sqrt((k + 0.5) / 26), e = 2.1; m.cord(Array.from({ length: 9 }, (_, i) => { const u = i / 8; return { p: at(0.62 + r * Math.cos(t) * (0.6 + (e - 0.6) * u), r * Math.sin(t) * (0.6 + (e - 0.6) * u), -1 - u * (long - 1 + 0.15 * Math.sin(k * 5))), n: [n[0], n[1], 0.2] }; }), cord, 0.085); }
};
/** An arch panel with its open ends `tail` cm down the back, over the mouth, its round end hanging in front. */
export const flapOver = (m, p, a, tail, lift = 0.5, out = 0.42) => {
  const b = p.back(0, 0, out).p, f = p.front(0, 0, out).p, gap = Math.abs(b[1] - f[1]);
  archOn(m, a, (x, y) => {
    if (y < tail) return p.back(-x, tail - y, out);
    if (y > tail + gap) return p.front(x, y - tail - gap, out);
    const k = (y - tail) / gap; return { p: [x, b[1] + (f[1] - b[1]) * k, b[2] + 0.3 + lift * Math.sin(Math.PI * k)], n: [0, 0, 1] };
  });
};
/** A place on the outside of an oval wall, x cm round from the middle of the front, right, back or left, d cm below the rim. */
export const roundWall = (profile, straight, side) => (x, d, out = 0) => {
  const N = profile.length - 1, q = Math.max(0, Math.min(N, N - d / 0.4)), i = Math.min(N - 1, Math.floor(q)), a = profile[i], b = profile[i + 1], k = q - i;
  const r = a.r + (b.r - a.r) * k, z = a.z + (b.z - a.z) * k - Math.min(0, d), nr = a.nr + (b.nr - a.nr) * k, nz = a.nz + (b.nz - a.nz) * k, l = Math.hypot(nr, nz) || 1;
  const Q = straight / 2 + (Math.PI * r) / 2, o = ovalAt(straight, r, { front: 0, right: Q, back: 2 * Q, left: -Q }[side] + x), n = [(o.n[0] * nr) / l, (o.n[1] * nr) / l, nz / l];
  return { p: [o.p[0] + n[0] * out, o.p[1] + n[1] * out, z + n[2] * out], n };
};
