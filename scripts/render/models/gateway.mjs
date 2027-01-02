import { matRegions } from "@/content/new/cot";
import { fringe, loops, marks, middle, ring, TOTAL } from "@/content/new/gateway";
import { look, looseEnd, spin } from "../kit.mjs";
import { joints, line, solid } from "../rug.mjs";

const mid = solid(middle), fill = solid(ring);
const core = (m) => { mid(m); line(m, loops, "tan"); joints(m, marks.a, 0.35); joints(m, marks.b, 0.35); fill(m); };
const all = (m) => { core(m); line(m, fringe, "tan"); joints(m, marks.c, 0.35); };
export default {
  views: Object.fromEntries(Object.entries(matRegions(TOTAL)).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { ...look(10, { from: [0, -1, 1.2] }), draw: (m) => mid(m, 7, { tail: looseEnd() }), arrow: spin(mid.s, 7.6) },
    2: { ...look(46, { from: [0, -1, 1.1] }), draw: (m) => mid(m) },
    3: { ...look(50, { from: [0, -1, 1.2] }), draw: (m) => { mid(m); line(m, loops, "tan"); joints(m, marks.a, 0.35); } },
    4: { ...look(58, { from: [0, -1, 1.1] }), draw: core },
    5: { ...look(30, { from: [0.1, -1, 1.3], at: [0, -24, 0] }), draw: (m) => { core(m); line(m, fringe, "tan", 0.72); joints(m, marks.c.slice(0, 58), 0.35); } },
    6: { ...look(70, { from: [0, -1, 0.85] }), draw: all },
  },
};
