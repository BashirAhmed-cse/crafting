import { vesselRegions } from "@/content/new/cot";
import { HAND, loftyBase, loftyWall } from "@/content/new/lofty";
import { buildFrames, hand, handFlat, look, pieces } from "../kit.mjs";

const p = pieces(loftyBase, loftyWall), H = 38;
const all = (m) => { p.sew(m); hand(m, HAND, p.front); hand(m, HAND, p.back); };
const f = buildFrames(p, loftyBase, loftyWall, 32, H, 12);
export default {
  views: Object.fromEntries(Object.entries(vesselRegions(loftyBase, loftyWall, { above: HAND.above + 0.8, wide: 1 })).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    ...f, 4: { ...look(34, { from: [0.25, 1, 0.55], at: [0, 0, 2] }), draw: (m) => p.sew(m, p.at(12) + 0.4) },
    6: { ...look(21, { from: [0, -0.9, 1.1] }), draw: (m) => handFlat(m, HAND) },
    7: { eye: [12, -66, 52], at: [0, -12, 36], fov: 32, draw: (m) => { p.sew(m); hand(m, HAND, p.front); } },
    8: { ...look(58, { from: [-0.6, -1, 0.5], at: [0, 0, 22] }), draw: all },
  },
};
