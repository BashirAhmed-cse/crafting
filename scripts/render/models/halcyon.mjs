import { matRegions } from "@/content/new/cot";
import { border, crossings, disc, heads, laps, marks, middle, places, ring, TOTAL } from "@/content/new/halcyon";
import { look } from "../kit.mjs";
import { joints, line, overLine, solid } from "../rug.mjs";

const mid = solid(middle), fill = solid(ring), rim = solid(border), discs = (m, n = places.length) => places.slice(0, n).forEach(({ p }) => solid(disc, p)(m));
const lattice = (m, n) => { line(m, laps[0], "tan"); if (n > 1) overLine(m, laps[1], "tan", crossings.map((c) => c.p)); };
const core = (m) => { mid(m); lattice(m, 2); joints(m, heads.inner, 0.35); joints(m, heads.outer, 0.35); fill(m); };
const all = (m) => { core(m); discs(m); joints(m, marks.inner); joints(m, marks.side, 0.6); joints(m, marks.outer); rim(m); };
export default {
  views: Object.fromEntries(Object.entries(matRegions(TOTAL)).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { ...look(22, { from: [0, -1, 1.2] }), draw: (m) => mid(m) },
    2: { ...look(27, { from: [0, -1, 1.4] }), draw: (m) => { mid(m); lattice(m, 1); } },
    3: { ...look(27, { from: [0, -1, 1.4] }), draw: (m) => { mid(m); lattice(m, 2); joints(m, heads.inner, 0.35); } },
    4: { ...look(62, { from: [0, -1, 1.1] }), draw: core },
    5: { ...look(84, { from: [0, -1, 1.1] }), draw: (m) => { core(m); discs(m, 15); } },
    6: { ...look(40, { from: [0.1, -1, 1.2], at: [0, -32, 0] }), draw: (m) => { core(m); discs(m); joints(m, marks.outer); rim(m, 2.98); } },
    7: { ...look(112, { from: [0, -1, 0.85] }), draw: all },
  },
};
