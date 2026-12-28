import { BORDER, border, loops, LOOPS, middle, RIN, ROUT, soleilRegions } from "@/content/new/soleil";
import { arc, polar, upTo } from "@/content/new/free";
import { flat, sheet } from "../sheet.mjs";
import { looseEnd, lying, pathOn, seamOn, turnArrow } from "../free.mjs";

const mid = sheet({ profile: flat(middle) }), out = sheet({ profile: flat(border) });
const full = (m, s) => s.sew(m, 0.35, s.rows + 1);
const S = 360 / LOOPS;
const ring = (m, share, outer) => {
  pathOn(m, share === 1 ? [...loops, loops[0]] : upTo(loops, share), lying, "ivory");
  for (let k = 0; k < LOOPS * share; k++) { if (share === 1 || k < LOOPS * share - 1) seamOn(m, arc([0, 0], RIN, 90 - (k + 0.5) * S + 2, 90 - (k + 0.5) * S - 2), lying); if (outer) seamOn(m, arc([0, 0], ROUT, 90 - k * S + 2.2, 90 - k * S - 2.2), lying); }
};
const all = (m) => { full(m, mid); ring(m, 1, true); out.sew(m, 1, BORDER + 1); };
const next = () => Array.from({ length: 12 }, (_, i) => [...polar(15.6, -88 - i * 2.4), 0.8]);
export default {
  views: { top: { region: soleilRegions.top, draw: all }, bottom: { region: soleilRegions.bottom, draw: all }, side: { region: soleilRegions.side, from: "front", draw: all } },
  frames: {
    1: { eye: [0, -11, 14], at: [1.5, 0, 0], fov: 36, draw: (m) => mid.sew(m, 0.35, 7, { tail: looseEnd() }), arrow: turnArrow(mid, 7.6, 0.08, 0.32) },
    2: { eye: [0, -26, 32], at: [1.5, 0, 0], fov: 36, draw: (m) => mid.sew(m, 0.35, 26, { tail: looseEnd() }), arrow: turnArrow(mid, 26, 0.07, 0.2) },
    3: { eye: [0, -34, 40], at: [0, 0, 0], fov: 36, draw: (m) => { full(m, mid); ring(m, 0.5, false); }, arrow: next },
    4: { eye: [0, -34, 40], at: [0, 0, 0], fov: 36, draw: (m) => { full(m, mid); ring(m, 1, false); } },
    5: { eye: [3, 4, 22], at: [3, 11.6, 0], fov: 30, draw: (m) => { full(m, mid); ring(m, 1, true); out.sew(m, 1, 1.98, { threads: false }); } },
    6: { eye: [0, -34, 44], at: [0, 0, 0], fov: 38, draw: all },
  },
};
