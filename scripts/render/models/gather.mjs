import { archAt, BOWL_LEAN, bowlBase, BOWLS, bowlWall, gatherRegions, HIGH, HOLE, RING_R, TRAY_LEAN, trayBase, trayWall } from "@/content/new/gather";
import { basket, flat, sheet } from "../sheet.mjs";

const rad = (d) => (d * Math.PI) / 180;
const profile = basket(trayBase, trayWall, () => rad(TRAY_LEAN));
/** Rows above the gap rise over it, half a turn apart. */
const lift = (q, t) => {
  const row = q - trayBase.turns + 1;
  if (row <= HOLE.from) return 0;
  const x = (((t * 2 + 0.5) % 1) - 0.5) / 2; // distance from t = 0 or 0.5
  const d = 0.25 - Math.abs(x); // distance from the two sides, as a share of the turn
  const c = d * 2 * Math.PI * (trayWall.bottomW / 2 + 1);
  return Math.min(1, row - HOLE.from) * archAt(c);
};
const tray = sheet({ profile, lift });
const plain = sheet({ profile });
const base = sheet({ profile: flat(trayBase) });
const bowlProfile = (z) => basket(bowlBase, bowlWall, () => rad(BOWL_LEAN)).map((p) => ({ ...p, z: p.z + z }));
const bowl = (at, z = 0) => sheet({ at, rot: 0.7 + at[0], profile: bowlProfile(z) });
const full = (m, s) => s.sew(m, 0.35, s.rows + 1);
const spots = Array.from({ length: BOWLS }, (_, i) => { const a = Math.PI / 2 - (i * 2 * Math.PI) / BOWLS; return [RING_R * Math.cos(a), RING_R * Math.sin(a)]; });
const all = (m) => { full(m, tray); for (const p of spots) full(m, bowl(p, 0.4)); };
const loose = (p) => Array.from({ length: 60 }, (_, i) => { const u = (i + 1) * 0.3; return [p[0] + u, p[1] + 0.12 * u, 0.2 + (p[2] - 0.2) * Math.max(0, 1 - u / 6) ** 2]; });
const ring = (s, q, a, b, up = 0.8) => () => Array.from({ length: 15 }, (_, i) => { const f = s.point(q, a + ((b - a) * i) / 14).p; return [f[0], f[1], f[2] + up]; });
const floor = sheet({ profile: flat(bowlBase) });
const one = bowl([0, 0]);
const gather = {
  hero: { eye: [18, -44, 40], at: [0, 0, 2.2], fov: 38, W: 1100, H: 1000, draw: all },
  views: Object.fromEntries(Object.entries(gatherRegions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -11, 14], at: [1.5, 0, 0], fov: 36, draw: (m) => base.sew(m, 0.35, 7, { tail: loose }), arrow: ring(base, 7.6, 0.08, 0.32) },
    2: { eye: [0, -34, 43], at: [1.5, 0, 0], fov: 34, draw: (m) => base.sew(m, 0.35, 37, { tail: loose }), arrow: ring(base, 37, 0.07, 0.2) },
    3: { eye: [10, -44, 30], at: [0, 0, 1.8], fov: 38, draw: (m) => plain.sew(m, 0.35, 46.5) },
    4: { eye: [40, -26, 20], at: [0, 0, HIGH / 2], fov: 38, draw: (m) => full(m, tray) },
    5: { eye: [0, -11, 14], at: [1.2, 0, 0], fov: 36, draw: (m) => floor.sew(m, 0.35, 9, { tail: loose }) },
    6: { eye: [3, -18, 13], at: [0, 0, 1.6], fov: 38, draw: (m) => full(m, one) },
    7: { eye: [4, -40, 25], at: [0, 0, 1.4], fov: 42, draw: (m) => { for (const p of [[-12, 4], [0, 5.5], [12, 4], [-6.2, -6], [6.2, -6]]) full(m, bowl(p)); } },
    8: { eye: [-20, -40, 40], at: [0, 0, 2], fov: 38, draw: all },
  },
};
export default gather;
