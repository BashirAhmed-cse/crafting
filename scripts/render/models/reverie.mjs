import { matRegions } from "@/content/new/cot";
import { border, disc, LONG, marks, middle, places, WIDE } from "@/content/new/reverie";
import { look, looseEnd, spin } from "../kit.mjs";
import { joints, solid } from "../rug.mjs";

const mid = solid(middle), rim = solid(border), discs = (m, n = places.length) => places.slice(0, n).forEach(({ p }) => solid(disc, p)(m));
const all = (m) => { mid(m); discs(m); joints(m, marks.inner); joints(m, marks.side, 0.6); joints(m, marks.outer); rim(m); };
export default {
  views: Object.fromEntries(Object.entries(matRegions(LONG, WIDE)).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { ...look(66, { from: [0, -1, 1.1] }), draw: (m) => mid(m, 6, { tail: looseEnd(8) }), arrow: spin(mid.s, 6.6, 0.03, 0.1) },
    2: { ...look(88, { from: [0, -1, 1.1] }), draw: (m) => mid(m) },
    3: { ...look(11, { from: [0, -1, 1.2] }), draw: (m) => solid(disc)(m) },
    4: { ...look(104, { from: [0, -1, 1.1] }), draw: (m) => { mid(m); discs(m, 20); } },
    5: { ...look(46, { from: [0.2, -1, 1.2], at: [34, -12, 0] }), draw: (m) => { mid(m); discs(m); joints(m, marks.inner); joints(m, marks.outer); rim(m, 2.98); } },
    6: { ...look(118, { from: [-0.4, -1, 0.9] }), draw: all },
  },
};
