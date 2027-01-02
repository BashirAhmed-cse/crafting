import { AT, boxBase, boxWall, lid, lidWall, regions, ROUND_STRAP, roundBase, roundLid, roundLidWall, roundWall, STRAP } from "@/content/new/tandem";
import { body, cap, look, looseEnd, pieces, spin, strapOn } from "../kit.mjs";

const p = pieces(boxBase, boxWall);
const box = (m, x = AT.box) => body(boxBase, boxWall, [x, 0])(m), rbox = (m, x = AT.round) => body(roundBase, roundWall, [x, 0])(m);
const top = (m, x = AT.box, y = 0, z = 10) => { cap(lid, lidWall, z, [x, y])(m); strapOn(m, STRAP, z, [x, y]); }, rtop = (m, x = AT.round, y = 0, z = 8) => { cap(roundLid, roundLidWall, z, [x, y])(m); strapOn(m, ROUND_STRAP, z, [x, y]); };
const all = (m) => { box(m); rbox(m); top(m); rtop(m); };
export default {
  views: { front: { region: regions.front, draw: all }, side: { region: regions.side, draw: (m) => { box(m, 0); top(m, 0); } }, top: { region: regions.top, draw: all }, bottom: { region: regions.bottom, draw: all } },
  frames: {
    1: { ...look(24, { from: [0, -1, 1.1], at: [1, 0, 0] }), draw: (m) => p.lay(m, 5, { tail: looseEnd() }), arrow: spin(p.floor, 5.6) },
    2: { ...look(38, { from: [0, -1, 1.15], at: [1, 0, 0] }), draw: (m) => p.lay(m, undefined, { tail: looseEnd() }), arrow: spin(p.floor, 23.6, 0.03, 0.15) },
    3: { ...look(38, { from: [0.3, 1, 0.7] }), draw: (m) => p.sew(m, p.at(4) + 0.6) },
    4: { ...look(40, { at: [0, 0, 4] }), draw: (m) => p.sew(m) },
    5: { ...look(42, { from: [0.25, -1, 0.9], at: [0, 0, 1] }), draw: (m) => body(lid, lidWall)(m) },
    6: { ...look(48, { from: [0.1, -1, 0.9], at: [0, 0, 3] }), draw: (m) => { rbox(m, -13); body(roundLid, roundLidWall, [13.5, 0])(m); } },
    7: { ...look(35, { from: [0.3, -1, 0.75], at: [0, 0, 3] }), draw: (m) => top(m, 0, 0, 4) },
    8: { ...look(54, { from: [0.15, -1, 0.62], at: [1, 4, 3] }), draw: (m) => { box(m, -14); top(m, -14); rbox(m, 17); rtop(m, 19, 24, 3.2); } },
  },
};
