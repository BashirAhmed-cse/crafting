import { aroundUp, BAND, DIP, filigreeBase, filigreeRegions, filigreeWall, FULL, gapAt, HIGH, LEAN, LOOPS, loops, LOW, PITCH, SHORT, STRAP, UPPER } from "@/content/new/filigree";
import { basket, flat, sheet } from "../sheet.mjs";
import { looseEnd, turnArrow } from "../free.mjs";
import { ovalAt } from "../wall.mjs";

const a = (LEAN * Math.PI) / 180, S = Math.sin(a), C = Math.cos(a), straight = filigreeBase.straight;
const profile = basket(filigreeBase, filigreeWall, () => a), body = sheet({ straight, profile }), base = sheet({ straight, profile: flat(filigreeBase) });
const low = profile[profile.length - 1], wall = (m, to = body.rows + 1) => body.sew(m, 0.35, to);
/** `s` cm round from the front middle, `d` cm up the slope from the top of the brown wall. */
const at = (s, d, out = 0) => { const r = low.r + S * d, f = ovalAt(straight, r, s); return { p: [f.p[0] + f.n[0] * out * C, f.p[1] + f.n[1] * out * C, low.z + 0.2 * C + d * C - out * S], n: [f.n[0] * C, f.n[1] * C, -S] }; };
const around = (d) => 2 * straight + 2 * Math.PI * (low.r + S * d);
const band = (m, share = 1) => { const L = LOOPS * PITCH, p = loops(LOOPS), n = Math.round(p.length * share), pts = p.slice(0, n).map(([x, y]) => { const d = y + 0.2; return at((x / L) * around(d) - 2, d); }); if (share === 1) pts.push(pts[0]); m.cord(pts, "cream"); };
const arcRow = (from, to, d) => { const n = Math.max(2, Math.round((to - from) / 0.3)); return Array.from({ length: n + 1 }, (_, i) => at(from + ((to - from) * i) / n, d)); };
const zig = (m, from, to, d) => { for (const side of [1, -1]) { const n = Math.round((to - from) / 0.105); m.thread(Array.from({ length: n + 1 }, (_, i) => at(from + ((to - from) * i) / n, d + (i % 2 ? 0.12 : -0.12), side * 0.205).p)); } };
const upper = (m, to) => {
  for (let k = 1; k <= to; k++) {
    const d = BAND + 0.4 * k - 0.2, L = around(d);
    if (k <= FULL) { m.cord(arcRow(0, L, d), "cream"); if (k > 1) zig(m, 0, L, d - 0.2); }
    else if (k <= FULL + SHORT) { const g = gapAt(k - FULL) / 2; m.cord(arcRow(g, L - g, d), "cream"); zig(m, g, L - g, d - 0.2); }
    else { const g = gapAt(SHORT) / 2, h = gapAt(1) / 2, e = BAND + 0.4 * FULL + 0.2, pts = [...arcRow(-h, h, e)]; for (let i = 1; i < 26; i++) pts.push(at(h + ((g - h) * i) / 26, e + ((d - e) * i) / 26)); pts.push(...arcRow(g, L - g, d)); for (let i = 1; i <= 26; i++) pts.push(at(-g + ((g - h) * i) / 26, d - ((d - e) * i) / 26)); m.cord(pts, "cream"); zig(m, g, L - g, d - 0.2); }
  }
};
const top = BAND + 0.4 * UPPER;
const strap = (m, side) => {
  const half = 12, legs = (STRAP.len - 2 * STRAP.sewn - Math.PI * half) / 2, mid = side < 0 ? 0 : around(top) / 2;
  const rim = (x) => at(mid + x * 1.02, top, -0.42), Yp = rim(half).p[1];
  for (let r = 0; r < STRAP.rows; r++) {
    const w = (r - 1.5) * 0.4, x = half + w, pts = [];
    for (let s = 0; s < STRAP.sewn; s += 0.3) pts.push(at(mid - x * 1.02, top - STRAP.sewn + s, -0.42));
    for (let s = 0.2; s < legs; s += 0.3) pts.push({ p: [(side < 0 ? -1 : 1) * Math.abs(rim(-x).p[0]), Yp, HIGH + s], n: [0, side, 0] });
    const e = Math.abs(rim(x).p[0]);
    for (let i = 0; i <= 28; i++) { const g = Math.PI - (i / 28) * Math.PI; pts.push({ p: [-side * e * Math.cos(g), Yp, HIGH + legs + e * Math.sin(g)], n: [0, side, 0] }); }
    for (let s = legs; s > 0.2; s -= 0.3) pts.push({ p: [-side * e, Yp, HIGH + s], n: [0, side, 0] });
    for (let s = STRAP.sewn; s > 0; s -= 0.3) pts.push(at(mid + x * 1.02, top - STRAP.sewn + s, -0.42));
    m.cord(pts, "cream");
  }
};
const all = (m) => { wall(m); band(m); upper(m, UPPER); strap(m, -1); strap(m, 1); };
void aroundUp; void DIP; void LOW;
const n0 = filigreeBase.turns;
export default {
  views: Object.fromEntries(Object.entries(filigreeRegions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -20, 24], at: [2, 0, 0], fov: 42, draw: (m) => base.sew(m, 0.35, 3, { tail: looseEnd() }), arrow: turnArrow(base, 3.6, 0.03, 0.2) },
    2: { eye: [0, -28, 34], at: [2, 0, 0], fov: 38, draw: (m) => base.sew(m, 0.35, n0, { tail: looseEnd() }), arrow: turnArrow(base, n0 + 0.6, 0.02, 0.14) },
    3: { eye: [10, -48, 28], at: [0, 0, 4], fov: 38, draw: (m) => wall(m) },
    4: { eye: [10, -50, 26], at: [0, 0, 6], fov: 38, draw: (m) => { wall(m); band(m); } },
    5: { eye: [10, -56, 28], at: [0, 0, 10], fov: 38, draw: (m) => { wall(m); band(m); upper(m, FULL); } },
    6: { eye: [8, -58, 30], at: [0, 0, 12], fov: 38, draw: (m) => { wall(m); band(m); upper(m, UPPER); } },
    7: { eye: [16, -84, 40], at: [0, 0, 24], fov: 40, draw: all },
  },
};
