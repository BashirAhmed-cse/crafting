import { A, AT, EAR, EARS, regions, sets, TASSEL, TASSELS } from "@/content/new/cadence";
import { body, buildFrames, hand, handFlat, look, pieces, shifted, tassel } from "../kit.mjs";

const P = Object.fromEntries(Object.entries(sets).map(([k, q]) => [k, pieces(q.base, q.wall)]));
const hang = (m, k, at) => {
  const t = TASSELS.find(([n]) => n === k); if (!t) return;
  const [, n, d] = t, r = sets[k].wide / 2, z = sets[k].high - d;
  for (let i = 0; i < n; i++) { const a = n === 2 ? i * Math.PI : (i * 2 * Math.PI) / n - Math.PI / 2 + (n === 4 ? Math.PI / 4 : 0), c = [Math.cos(a), Math.sin(a), 0]; tassel(m, [at[0] + r * c[0], at[1] + r * c[1], z], c, TASSEL.long, "ivory"); }
};
const full = (m, k, at = AT[k], extra = true) => { body(sets[k].base, sets[k].wall, at)(m); if (!extra) return; const e = EARS.find(([n]) => n === k); if (e) { const h = { ...EAR, cord: e[1] }; hand(m, h, shifted(P[k].right, at)); hand(m, h, shifted(P[k].left, at)); } hang(m, k, at); };
const all = (m) => { for (const k of "ABCDE") full(m, k); };
const p = P.A;
export default {
  views: Object.fromEntries(Object.entries(regions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    ...buildFrames(p, A.base, A.wall, 32, 20, 29),
    1: { ...look(9, { from: [0, -1, 1.2] }), draw: (m) => p.lay(m, 6) },
    5: { ...look(38, { at: [0, 0, 9] }), draw: (m) => p.sew(m) },
    6: { ...look(70, { from: [0, -1, 0.5], at: [1, 0, 6] }), draw: (m) => { full(m, "B", [-27, 4], false); full(m, "C", [-3, -4], false); full(m, "D", [19, 4], false); full(m, "E", [35, -6], false); } },
    7: { ...look(10, { from: [0, -0.9, 1.1] }), draw: (m) => handFlat(m, EAR) },
    8: { ...look(34, { from: [0.25, -1, 0.5], at: [0, 0, 6] }), draw: (m) => full(m, "C", [0, 0]) },
    9: { ...look(74, { from: [0.05, -1, 0.55], at: [-1, 0, 7] }), draw: all },
  },
};
