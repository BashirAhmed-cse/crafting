import { button, FRONT, HAND, HIGH, LEAN, MOUTH, tab, TAB, tidalBase, tidalRegions, tidalWall } from "@/content/new/tidal";
import { buildFrames, hand, handFlat, look, onFront, overMouth, pieces } from "../kit.mjs";

const round = pieces(tidalBase, tidalWall, () => LEAN), p = pieces(tidalBase, tidalWall, () => LEAN, MOUTH);
const bag = (m) => { p.sew(m); hand(m, HAND, p.front); hand(m, HAND, p.back); };
const all = (m) => { bag(m); overMouth(m, p, tab, TAB.back, TAB.long); onFront(m, p.front, button, 0, FRONT - TAB.wide / 2, 0.86); };
export default {
  views: Object.fromEntries(Object.entries(tidalRegions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    ...buildFrames(round, tidalBase, tidalWall, 34, HIGH, 30),
    5: { ...look(52, { at: [0, 0, 14] }), draw: (m) => round.sew(m) },
    6: { ...look(36, { from: [0, -0.9, 1.1], at: [0, 2, 0] }), draw: (m) => handFlat(m, HAND) },
    7: { ...look(60, { from: [0.3, -1, 0.5], at: [0, 0, 24] }), draw: bag },
    8: { ...look(60, { from: [0.3, -1, 0.35], at: [0, 0, 24] }), draw: all },
  },
};
