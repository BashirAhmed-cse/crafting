import { CENTRE, colour, CORNER, EDGE, HALF, ROWS, SAGE, TAB } from "@/content/new/meadow";
import { roundRect } from "@/content/new/paths";
import { flat, ribbon, sheet } from "../sheet.mjs";
import { looseEnd, seamOn, turnArrow } from "../free.mjs";
import { dense } from "../wall.mjs";

const Z = 0.62, place = (x, y) => ({ p: [x, y, Z], n: [0, 0, 1] });
const mid = sheet({ profile: flat(CENTRE) });
const line = (o) => roundRect(HALF + o, HALF + o, CORNER + o);
const frame = (m, to) => { for (let n = 1; n <= to; n++) { m.cord(dense(line(0.4 * n - 0.2)).map(([x, y]) => place(x, y)), colour(n)); if (n > 1) seamOn(m, line(0.4 * (n - 1)), place); } };
const lift = (m) => ({ cord: (p, c) => m.cord(p.map((q) => ({ p: [q.p[0], q.p[1], q.p[2] + Z - 0.2], n: q.n })), c), thread: (p, r) => m.thread(p.map((q) => [q[0], q[1], q[2] + Z - 0.2]), r) });
const tab = (m) => { const leg = (TAB.len - 1.3) / 2; ribbon(m, (s, w) => { const x = w - 1; if (s < leg) return { p: [x, EDGE - leg + s, Z + 0.42], n: [0, 0, 1] }; if (s > leg + 1.3) return { p: [x, EDGE - (s - leg - 1.3), Z - 0.42], n: [0, 0, -1] }; const g = ((s - leg) / 1.3) * Math.PI; return { p: [x, EDGE + 0.42 * Math.sin(g), Z + 0.42 * Math.cos(g)], n: [0, Math.sin(g), Math.cos(g)] }; }, { len: TAB.len, rows: TAB.rows, cord: "brown" }); m.thread([[-0.6, EDGE - 3.2, Z + 0.66], [0.6, EDGE - 2.2, Z + 0.66]], 0.05); m.thread([[0.6, EDGE - 3.2, Z + 0.66], [-0.6, EDGE - 2.2, Z + 0.66]], 0.05); };
const card = (m) => { for (let y = -HALF + 0.3; y < HALF; y += 0.36) { const c = Math.max(0, Math.abs(y) - (HALF - CORNER)), x = HALF - CORNER + Math.sqrt(Math.max(0, CORNER * CORNER - c * c)) - 0.25; m.cord([{ p: [-x, y, 0.2], n: [0, 0, 1] }, { p: [x, y, 0.2], n: [0, 0, 1] }], "thread"); } };
void card;
const eye = [0, -32, 38], at = [0, 0, 0];
export default {
  views: {},
  frames: {
    1: { eye: [0, -18, 22], at: [1.5, 0, 0], fov: 40, draw: (m) => mid.sew(m, 0.35, 18, { tail: looseEnd() }), arrow: turnArrow(mid, 18, 0.07, 0.2) },
    2: { eye: [0, -20, 24], at, fov: 40, draw: (m) => frame(m, 2) },
    3: { eye, at, fov: 36, draw: (m) => frame(m, SAGE) },
    4: { eye, at, fov: 38, draw: (m) => frame(m, ROWS) },
    5: { eye, at: [0, 0.6, 0], fov: 40, draw: (m) => { frame(m, ROWS); mid.sew(lift(m), 0.35, 19); tab(m); } },
  },
};
