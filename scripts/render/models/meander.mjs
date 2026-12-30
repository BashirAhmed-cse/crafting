import { D, DISC, inner, LINEUP, outer, WAVE, wave } from "@/content/new/meander";
import { band } from "@/content/new/paths";
import { flat, sheet } from "../sheet.mjs";
import { looseEnd, lying, pathOn, seamOn, turnArrow } from "../free.mjs";

const one = sheet({ profile: flat(DISC) });
const discs = (m) => { for (let i = 0; i < 4; i++) sheet({ profile: flat(DISC), at: [-LINEUP / 2 + i * D, 0] }).sew(m, 0.35, 10); };
const mid = sheet({ profile: flat(inner), straight: inner.straight }), rim = sheet({ profile: flat(outer), straight: outer.straight });
const waves = (m, n) => { const b = band(wave, WAVE.cords, true).slice(0, n); for (const p of b) pathOn(m, p, lying, "jute"); for (let i = 1; i < n; i++) seamOn(m, b[i].map((q, k) => [(q[0] + b[i - 1][k][0]) / 2, (q[1] + b[i - 1][k][1]) / 2]), lying); };
export default {
  views: {},
  frames: {
    1: { eye: [0, -11, 14], at: [1.2, 0, 0], fov: 38, draw: (m) => one.sew(m, 0.35, 9, { tail: looseEnd() }), arrow: turnArrow(one, 9.4, 0.08, 0.28) },
    2: { eye: [0, -30, 34], at: [1, 0, 0], fov: 40, draw: (m) => { discs(m); mid.sew(m, 1, 2.1, { tail: looseEnd(20) }); }, arrow: turnArrow(mid, 2.6, 0.03, 0.14) },
    3: { eye: [0, -40, 46], at: [0, 0, 0], fov: 42, draw: (m) => { discs(m); mid.sew(m, 1, 21); } },
    4: { eye: [0, -48, 54], at: [0, 0, 0], fov: 42, draw: (m) => { discs(m); mid.sew(m, 1, 21); waves(m, WAVE.cords); } },
    5: { eye: [0, -50, 58], at: [0, 0, 0], fov: 42, draw: (m) => { discs(m); mid.sew(m, 1, 21); waves(m, WAVE.cords); rim.sew(m, 1, 4); } },
    6: { eye: [0, -60, 70], at: [0, 0, 0], fov: 42, draw: (m) => { discs(m); mid.sew(m, 1, 21); waves(m, WAVE.cords); rim.sew(m, 1, 23); } },
  },
};
