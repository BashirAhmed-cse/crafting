import { ARCS, arcs, COIL, orbitRegions, outline, RAD, row, SIDE, STRAP } from "@/content/new/orbit";
import { flat, sheet } from "../sheet.mjs";
import { looseEnd, lying, pathOn, seamOn, turnArrow } from "../free.mjs";
import { dense, stuck } from "../wall.mjs";
import { offset } from "@/content/new/paths";

const mid = sheet({ profile: flat(COIL) });
const Y = SIDE.rows * 0.2 + 0.2;
/** A panel standing up, front at -Y, back at +Y. The outside faces away from the bag. */
const stand = (side) => (x, y, o = 0) => ({ p: [-side * x, side * (Y + o), y + RAD], n: [0, side, 0] });
const seams = (m, put, to = ARCS) => { for (let j = 0; j < to; j++) seamOn(m, dense(row(j + 0.5 < 1 ? 0.5 : j + 0.5)).filter((_, i, a) => i > 2 && i < a.length - 3), put); };
const panel = (m, put, to = ARCS) => { pathOn(m, dense(arcs(to)), put, "jute"); seams(m, put, to); stuck(mid, m, put, 22); };
const flatPanel = (m, to) => { panel(m, (x, y, o = 0) => { const f = lying(x, y); f.p[2] += o; return f; }, to); };
const gusset = (m) => { const p = dense(offset(outline, 0.4)), put = (y) => (x, z) => ({ p: [x, y, z + RAD], n: [x / RAD, 0, z / RAD] }); for (let r = 1; r <= SIDE.rows; r++) { const y = -Y + 0.4 * r - 0.2 + 0.2; pathOn(m, p, put(y - 0.2 + 0.0), "jute"); } };
const straps = (m) => {
  const free = STRAP.len - 2 * STRAP.sewn;
  for (const side of [-1, 1]) for (const k of [0, 1]) for (const d of [-0.2, 0.2]) {
    const x = STRAP.x - k * STRAP.gap + d, bow = 0.5 * Math.PI * x * 2, up = (free - Math.PI * STRAP.x) / 2 - k * 0.6, y0 = -1, y1 = y0 + STRAP.sewn + up, pts = [];
    void bow;
    for (let y = y0; y < y1; y += 0.3) pts.push([-x, y]);
    for (let i = 0; i <= 24; i++) { const g = Math.PI - (i / 24) * Math.PI; pts.push([x * Math.cos(g), y1 + x * Math.sin(g)]); }
    for (let y = y1; y > y0; y -= 0.3) pts.push([x, y]);
    m.cord(pts.map(([a, b]) => ({ p: [a, side * (Y - 0.42), b + RAD], n: [0, side, 0] })), "jute");
  }
};
const all = (m) => { panel(m, stand(-1)); panel(m, stand(1)); gusset(m); straps(m); };
export default {
  views: Object.fromEntries(Object.entries(orbitRegions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [0, -20, 25], at: [1.5, 0, 0], fov: 40, draw: (m) => mid.sew(m, 0.35, 21, { tail: looseEnd() }), arrow: turnArrow(mid, 21, 0.07, 0.2) },
    2: { eye: [0, -26, 34], at: [0, 1, 0], fov: 38, draw: (m) => flatPanel(m, 6) },
    3: { eye: [0, -34, 44], at: [0, -1.6, 0], fov: 42, draw: (m) => flatPanel(m, ARCS) },
    4: { eye: [30, -56, 34], at: [0, 0, 15], fov: 38, draw: (m) => { panel(m, stand(-1)); gusset(m); } },
    5: { eye: [28, -88, 44], at: [0, 0, 26], fov: 38, draw: all },
  },
};
