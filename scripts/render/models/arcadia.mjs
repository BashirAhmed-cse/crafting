import { arcadiaBase, band, HAND, PANEL, regions, shell, side, SIDE } from "@/content/new/arcadia";
import { lying } from "../free.mjs";
import { archOn, hand, handFlat, look, looseEnd, pieces, roundWall, spin } from "../kit.mjs";
import { basket, flat, sheet } from "../sheet.mjs";
import { onWall, stuck } from "../wall.mjs";

const rad = (d) => (d * Math.PI) / 180, profile = basket(arcadiaBase, { rows: shell.rows, segs: [{ cord: "white", from: 1, to: shell.rows }] }, (n) => rad(shell.lean(n)));
const p = pieces(arcadiaBase, band, () => 14), at = (s) => roundWall(profile, shell.straight, s), H = shell.rows * 0.4;
const oval = (m, s) => stuck(sheet({ straight: side.straight, profile: flat(side) }), m, (x, y) => at(s)(y, H - SIDE.high / 2 - x, 0.42), side.turns + 1);
const arch = (m, s) => archOn(m, PANEL, (x, y) => at(s)(x, H - y, 0.84));
const grip = (m, s) => hand(m, HAND, onWall(profile, shell.straight, s), 0.3);
const all = (m) => { p.sew(m); oval(m, "left"); oval(m, "right"); arch(m, "front"); arch(m, "back"); grip(m, -1); grip(m, 1); };
const mid = (x, y) => lying(x, y - 16.4);
export default {
  views: Object.fromEntries(Object.entries(regions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { ...look(33, { from: [0, -1, 1.1], at: [1, 0, 0] }), draw: (m) => p.lay(m, 5, { tail: looseEnd() }), arrow: spin(p.floor, 5.6) },
    2: { ...look(44, { from: [0.25, -1, 0.7], at: [0, 0, 1] }), draw: (m) => p.sew(m) },
    3: { ...look(46, { from: [0, -0.9, 1.3] }), draw: (m) => archOn(m, PANEL, mid) },
    4: { ...look(42, { from: [0, -0.9, 1.3] }), draw: (m) => sheet({ straight: side.straight, profile: flat(side) }).sew(m, 0.76, side.turns + 1) },
    5: { ...look(33, { from: [0, -0.9, 1.1] }), draw: (m) => handFlat(m, HAND) },
    6: { ...look(58, { from: [0, -0.8, 1.3], at: [0, 6, 0] }), draw: (m) => { archOn(m, PANEL, mid); hand(m, HAND, (x, d) => { const q = lying(x, H - d - 16.4); return { p: [q.p[0], q.p[1], q.p[2] + 0.42], n: q.n }; }); } },
    7: { ...look(60, { from: [0.3, -1, 0.6], at: [0, 0, 13] }), draw: (m) => { p.sew(m); oval(m, "left"); oval(m, "right"); } },
    8: { ...look(68, { from: [0.35, -1, 0.5], at: [0, 0, 20] }), draw: (m) => { p.sew(m); oval(m, "left"); oval(m, "right"); arch(m, "front"); grip(m, -1); } },
    9: { ...look(68, { from: [0.15, -1, 0.28], at: [0, 0, 22] }), draw: all },
  },
};
