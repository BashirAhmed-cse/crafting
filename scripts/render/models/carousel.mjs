import { discD, discM, marks, middle, places, region, TOTAL } from "@/content/new/carousel";
import { matRegions } from "@/content/new/cot";
import { look, looseEnd, spin } from "../kit.mjs";
import { joints, solid } from "../rug.mjs";

const mid = solid(middle), disc = (m, i) => solid(i % 2 ? discD : discM, places[i].p)(m), discs = (m) => places.forEach((_, i) => disc(m, i));
const all = (m) => { mid(m); discs(m); joints(m, marks.inner, 1); joints(m, marks.side, 1); };
void region;
export default {
  views: Object.fromEntries(Object.entries(matRegions(TOTAL)).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { ...look(12, { from: [0, -1, 1.2] }), draw: (m) => mid(m, 8, { tail: looseEnd() }), arrow: spin(mid.s, 8.4) },
    2: { ...look(50, { from: [0, -1, 1.1] }), draw: (m) => mid(m, 40, { tail: looseEnd(24) }), arrow: spin(mid.s, 40.4, 0.05, 0.16) },
    3: { ...look(74, { from: [0, -1, 1.1] }), draw: (m) => mid(m) },
    4: { ...look(20, { from: [0, -1, 1.2] }), draw: (m) => solid(discD)(m) },
    5: { ...look(112, { from: [0, -1, 1.1] }), draw: (m) => { mid(m); for (let i = 0; i < 11; i++) disc(m, i); } },
    6: { ...look(36, { from: [0.1, -1, 1.3], at: [0, -36, 0] }), draw: all },
    7: { ...look(108, { from: [0, -1, 0.8] }), draw: all },
  },
};
