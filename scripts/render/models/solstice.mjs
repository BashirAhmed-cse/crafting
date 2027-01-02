import { matRegions } from "@/content/new/cot";
import { LONG, mat, WIDE } from "@/content/new/solstice";
import { flat, sheet } from "../sheet.mjs";
import { look, looseEnd, spin } from "../kit.mjs";

const s = sheet({ straight: mat.straight, profile: flat(mat) });
const all = (m) => s.sew(m, 0.76, s.rows + 1);
export default {
  views: Object.fromEntries(Object.entries(matRegions(LONG, WIDE)).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { eye: [22, -22, 30], at: [30, 1, 0], fov: 40, draw: (m) => s.sew(m, 0.76, 4, { tail: looseEnd() }), arrow: spin(s, 4.6, 0.06, 0.16) },
    2: { ...look(84, { from: [0.15, -1, 1.1] }), draw: (m) => s.sew(m, 0.76, 23, { tail: looseEnd(30) }) },
    3: { eye: [-2, 54, 40], at: [0, 9, 0], fov: 34, draw: (m) => s.sew(m, 0.76, 31) },
    4: { eye: [62, -42, 40], at: [38, -4, 0], fov: 38, draw: all },
    5: { ...look(98, { from: [-0.5, -1, 0.8] }), draw: all },
  },
};
