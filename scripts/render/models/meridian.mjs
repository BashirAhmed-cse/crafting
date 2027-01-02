import { BACK, FLAP, HAND, HIGH, LEAN, meridianBase, meridianRegions, meridianWall, MOUTH } from "@/content/new/meridian";
import { lying } from "../free.mjs";
import { archOn, buildFrames, flapOver, hand, handFlat, look, pieces } from "../kit.mjs";

const round = pieces(meridianBase, meridianWall, () => LEAN), p = pieces(meridianBase, meridianWall, () => LEAN, MOUTH);
const bag = (m) => { p.sew(m); hand(m, HAND, p.front, -0.42); hand(m, HAND, p.back, -0.42); };
const all = (m) => { bag(m); flapOver(m, p, FLAP, BACK, 0.3); };
export default {
  views: Object.fromEntries(Object.entries(meridianRegions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    ...buildFrames(round, meridianBase, meridianWall, 40, HIGH, 24),
    5: { ...look(54, { at: [0, 0, 11] }), draw: (m) => round.sew(m) },
    6: { ...look(29, { from: [0, -0.9, 1.1] }), draw: (m) => handFlat(m, HAND) },
    7: { ...look(60, { from: [0.25, -1, 0.6], at: [0, 0, 18] }), draw: bag },
    8: { ...look(38, { from: [0, -0.9, 1.1] }), draw: (m) => archOn(m, FLAP, (x, y) => lying(y - 16.6, x)) },
    9: { ...look(60, { from: [0.25, 1, 0.5], at: [0, 0, 18] }), draw: all },
    10: { ...look(62, { from: [0.2, -1, 0.3], at: [0, 0, 18] }), draw: all },
  },
};
