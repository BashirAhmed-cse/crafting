import { coil, earRow, row1, row2, whiskerRegions } from "@/content/new/whisker";
import { upTo } from "@/content/new/free";
import { flat, moved, sheet } from "../sheet.mjs";
import { looseEnd, lying, pathOn, seamOn, turnArrow } from "../free.mjs";

const c = sheet({ profile: flat(coil), rot: Math.PI });
const plain = sheet({ profile: flat(coil) });
/** Stitches between the coil and the first ear row only where they touch. */
const touch = (p) => Math.hypot(...p) < 4.43;
const first = (m, share = 1, tail) => {
  const p = upTo(row1, share);
  pathOn(m, tail ? [...p, ...tail(p)] : p, lying, "mustard");
  let run = [];
  for (const q of upTo(earRow(4.4), share)) { if (touch(q)) run.push(q); else { if (run.length > 2) seamOn(m, run, lying); run = []; } }
  if (run.length > 2) seamOn(m, run, lying);
};
const second = (m, share = 1, tail) => { const p = upTo(row2, share); pathOn(m, tail ? [...p, ...tail(p)] : p, lying, "ivory"); seamOn(m, upTo(earRow(4.8), share), lying); };
const on = (p) => { const [a, b] = p.slice(-2), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return Array.from({ length: 50 }, (_, i) => [b[0] + ((b[0] - a[0]) / l) * i * 0.3, b[1] + ((b[1] - a[1]) / l) * i * 0.3]); };
const body = (m) => c.sew(m, 0.35, 12);
const one = (m) => { body(m); first(m); second(m); };
const put = (m, x, y, z, g, tip = 0) => { const C = Math.cos(g), S = Math.sin(g), f = (p) => [x + p[0] * C - p[1] * S, y + p[0] * S + p[1] * C, z + p[2] + tip * p[0]], n = (q) => [q[0] * C - q[1] * S, q[0] * S + q[1] * C, q[2]]; one(moved(m, f, n)); };
const R = whiskerRegions;
export default {
  views: { top: { region: R.top, draw: one }, bottom: { region: R.bottom, draw: one }, side: { region: R.side, from: "front", draw: one } },
  frames: {
    1: { eye: [0, -9, 12], at: [1, 0, 0], fov: 38, draw: (m) => plain.sew(m, 0.35, 5, { tail: looseEnd() }), arrow: turnArrow(plain, 5.6, 0.08, 0.32) },
    2: { eye: [0, -13, 16], at: [1, 0, 0], fov: 38, draw: (m) => plain.sew(m, 0.35, 12, { tail: looseEnd() }), arrow: turnArrow(plain, 12.2, 0.07, 0.22) },
    3: { eye: [0, -12, 17], at: [0, 0.6, 0], fov: 38, draw: (m) => { body(m); first(m, 0.46, on); } },
    4: { eye: [0, -12, 17], at: [0, 0.4, 0], fov: 38, draw: (m) => { body(m); first(m); } },
    5: { eye: [0, -12, 17], at: [0, 0.6, 0], fov: 38, draw: (m) => { body(m); first(m); second(m, 0.62, on); } },
    6: { eye: [0, -15, 21], at: [0, 0.4, 0], fov: 38, draw: (m) => { put(m, -6.6, 0, 0, 0.25); put(m, 6.6, 0, 0, -0.2); } },
  },
};
