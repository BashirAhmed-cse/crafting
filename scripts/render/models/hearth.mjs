import { HAND, HIGH, hearthBase, hearthRegions, hearthWall, lid, lidWall, LOOP } from "@/content/new/hearth";
import { body, buildFrames, cap, hand, look, pieces, strapOn } from "../kit.mjs";

const p = pieces(hearthBase, hearthWall);
/** The free part of the handle stands off the wall, so the lid can pass. */
const off = (put) => (x, d, out) => put(x, d, out + (d < 4 ? 0.95 * Math.min(1, (4.6 - Math.max(0, d)) / 2.2) : 0));
const side = (m) => { hand(m, HAND, off(p.right)); hand(m, HAND, off(p.left)); };
const top = (m, z, at = [0, 0]) => { cap(lid, lidWall, z, at)(m); strapOn(m, LOOP, z, at); };
const all = (m) => { p.sew(m); side(m); top(m, HIGH + 0.4); };
export default {
  views: Object.fromEntries(Object.entries(hearthRegions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    ...buildFrames(p, hearthBase, hearthWall, 62, HIGH, 44),
    1: { ...look(10, { from: [0, -1, 1.2] }), draw: (m) => p.lay(m, 6) },
    5: { ...look(72, { at: [0, 0, 18] }), draw: (m) => p.sew(m) },
    6: { ...look(62, { from: [0.2, -1, 0.9] }), draw: (m) => body(lid, lidWall)(m) },
    7: { ...look(44, { from: [1, -0.75, 0.45], at: [22, -6, 30] }), draw: (m) => { p.sew(m); side(m); } },
    8: { ...look(28, { from: [0.35, -1, 0.7], at: [0, 0, 3] }), draw: (m) => top(m, 2.8) },
    9: { ...look(86, { from: [0.2, -1, 0.36], at: [0, 0, 27] }), draw: (m) => { p.sew(m); side(m); top(m, HIGH + 14); } },
  },
};
