import { band, fanfareBase, HAND, PANEL, regions, shell } from "@/content/new/fanfare";
import { base } from "@/content/new/spec";
import { lying } from "../free.mjs";
import { archOn, hand, handFlat, look, looseEnd, pieces, roundWall, spin } from "../kit.mjs";
import { basket } from "../sheet.mjs";
import { onWall } from "../wall.mjs";

const rad = (d) => (d * Math.PI) / 180, raise = (q) => ({ ...q, z: q.z + 0.6 });
const profile = basket(base(shell.straight, [["coffee", shell.turns]]), { rows: shell.rows, segs: [{ cord: "coffee", from: 1, to: shell.rows }] }, (n) => rad(shell.lean(n))).map(raise);
const p = pieces(fanfareBase, band), at = (s) => roundWall(profile, shell.straight, s), H = shell.rows * 0.4;
const panel = (m, s, out) => archOn(m, PANEL, (x, y) => at(s)(x, H - y, out));
const grip = (m, s) => hand(m, HAND, onWall(profile, shell.straight, s), -0.42);
const all = (m) => { p.sew(m); panel(m, "left", 0); panel(m, "right", 0.41); grip(m, -1); grip(m, 1); };
const mid = (x, y) => lying(x, y - 15);
export default {
  views: Object.fromEntries(Object.entries(regions).map(([k, region]) => [k, { region, draw: all }])),
  frames: {
    1: { ...look(31, { from: [0, -1, 1.1], at: [1, 0, 0] }), draw: (m) => p.lay(m, 5, { tail: looseEnd() }), arrow: spin(p.floor, 5.6) },
    2: { ...look(42, { from: [0.25, -1, 0.7], at: [0, 0, 1] }), draw: (m) => p.sew(m) },
    3: { ...look(22, { from: [0, -0.9, 1.3] }), draw: (m) => archOn(m, PANEL, (x, y) => lying(x, y - 6), 14) },
    4: { ...look(56, { from: [0, -0.9, 1.3] }), draw: (m) => archOn(m, PANEL, mid) },
    5: { ...look(38, { from: [0, -0.9, 1.1] }), draw: (m) => handFlat(m, HAND) },
    6: { ...look(54, { from: [0.35, -1, 0.5], at: [0, 0, 13] }), draw: (m) => { p.sew(m); panel(m, "left", 0); } },
    7: { ...look(54, { from: [0.25, -1, 0.5], at: [0, 0, 14] }), draw: (m) => { p.sew(m); panel(m, "left", 0); panel(m, "right", 0.41); } },
    8: { ...look(70, { from: [0.2, -1, 0.3], at: [0, 0, 25] }), draw: all },
  },
};
