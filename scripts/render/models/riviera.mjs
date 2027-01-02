import { matRegions } from "@/content/new/cot";
import { border, CORDS, LONG, marks, middle, wave, WIDE } from "@/content/new/riviera";
import { look, looseEnd, spin } from "../kit.mjs";
import { joints, solid, strand } from "../rug.mjs";

const mid = solid(middle), rim = solid(border), waves = (m, n = CORDS) => strand(m, wave, CORDS, "khaki", n);
const all = (m) => { mid(m); waves(m); joints(m, marks.inner); joints(m, marks.outer); rim(m); };
export default {
  views: Object.fromEntries(Object.entries(matRegions(LONG, WIDE)).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { ...look(66, { from: [0, -1, 1.1] }), draw: (m) => mid(m, 6, { tail: looseEnd(8) }), arrow: spin(mid.s, 6.6, 0.03, 0.1) },
    2: { ...look(88, { from: [0, -1, 1.1] }), draw: (m) => mid(m) },
    3: { ...look(90, { from: [0, -1, 1.1] }), draw: (m) => { mid(m); waves(m, 1); } },
    4: { ...look(44, { from: [0.2, -1, 1.2], at: [32, -8, 0] }), draw: (m) => { mid(m); waves(m); joints(m, marks.inner); } },
    5: { ...look(44, { from: [0.2, -1, 1.2], at: [32, -10, 0] }), draw: (m) => { mid(m); waves(m); joints(m, marks.inner); joints(m, marks.outer); rim(m, 2.98); } },
    6: { ...look(112, { from: [-0.4, -1, 0.9] }), draw: all },
  },
};
