import { AT, CUP_ROWS, cupBase, cupWall, LEAN, PANEL, regions, trayBase, trayWall } from "@/content/new/serene";
import { archOn, body, look, looseEnd, pieces, shifted, spin } from "../kit.mjs";
import { lying } from "../free.mjs";

const t = pieces(trayBase, trayWall, () => LEAN), c = pieces(cupBase, cupWall);
const cup = (m, at, wrap = true) => { body(cupBase, cupWall, at)(m); if (wrap) { const put = shifted(c.front, at); archOn(m, PANEL, (x, y) => put(y - 11, CUP_ROWS * 0.2 - x, 0.42)); } };
const all = (m) => { body(trayBase, trayWall, AT.tray, LEAN)(m); for (const at of AT.cups) cup(m, at); };
export default {
  views: Object.fromEntries(Object.entries(regions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { ...look(20, { from: [0, -1, 1.1], at: [1, 0, 0] }), draw: (m) => t.lay(m, 5, { tail: looseEnd() }), arrow: spin(t.floor, 5.6) },
    2: { ...look(27, { from: [0, -1, 1.15], at: [1, 0, 0] }), draw: (m) => t.lay(m, undefined, { tail: looseEnd() }), arrow: spin(t.floor, 16.6, 0.03, 0.15) },
    3: { ...look(28, { from: [0.3, 1, 0.7] }), draw: (m) => t.sew(m, t.at(3) + 0.6) },
    4: { ...look(28, { at: [0, 0, 1] }), draw: (m) => t.sew(m) },
    5: { ...look(17, { at: [0, 0, 3.4] }), draw: (m) => c.sew(m) },
    6: { ...look(20, { from: [0, -0.9, 1.1], at: [0, 0, 0] }), draw: (m) => archOn(m, PANEL, (x, y) => lying(y - 7.5, x)) },
    7: { ...look(17, { from: [0.25, -1, 0.45], at: [0, 0, 3.6] }), draw: (m) => cup(m, [0, 0]) },
    8: { ...look(34, { from: [0.1, -1, 0.75], at: [0, -2, 2] }), draw: all },
  },
};
