import { vesselRegions } from "@/content/new/cot";
import { HAND, troveBase, troveWall } from "@/content/new/trove";
import { buildFrames, hand, handFlat, look, pieces } from "../kit.mjs";

const p = pieces(troveBase, troveWall), H = 8.8;
const all = (m) => { p.sew(m); hand(m, HAND, p.right); hand(m, HAND, p.left); };
/** A paper roll, only to show the size. */
const roll = (m, x) => { for (let z = 0.6; z < 10.4; z += 0.38) m.cord(Array.from({ length: 73 }, (_, i) => { const a = (i * Math.PI) / 36; return { p: [x + 5.6 * Math.cos(a), 5.6 * Math.sin(a), z], n: [Math.cos(a), Math.sin(a), 0] }; }), "white"); for (let r = 2.2; r < 5.6; r += 0.38) m.cord(Array.from({ length: 73 }, (_, i) => { const a = (i * Math.PI) / 36; return { p: [x + r * Math.cos(a), r * Math.sin(a), 10.2], n: [0, 0, 1] }; }), "white"); };
export default {
  views: Object.fromEntries(Object.entries(vesselRegions(troveBase, troveWall, { above: HAND.above + 0.6, wide: 1 })).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    ...buildFrames(p, troveBase, troveWall, 40, H, 12),
    6: { ...look(12, { from: [0, -0.9, 1.1] }), draw: (m) => handFlat(m, HAND) },
    7: { eye: [58, -18, 20], at: [14, 0, 6], fov: 28, draw: (m) => { p.sew(m); hand(m, HAND, p.right); } },
    8: { ...look(44, { from: [0.35, -1, 0.8], at: [0, 0, 4] }), draw: (m) => { all(m); for (const x of [-12, 0, 12]) roll(m, x); } },
  },
};
