import { baseCm, roundDiameter } from "@/lib/geometry";
import type { HandbookProduct } from "../handbook";
import type { Cord, Drawing } from "../types";
import { cordLine, dash, HEX, line, zig, type Pt } from "./draw";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, pic, rings, threadOf, type Region } from "./spec";

/**
 * Flourish Table Runner: three discs in a row and six S-scrolls.
 * Positions are in cm from the middle of the big disc, x along the runner and y towards the back.
 */
export const mainDisc = base(0, [["ivory", 36]]);
export const endDisc = base(0, [["ivory", 22]]);
export const BIG = 6; // turns of the large coil of a scroll
export const SMALL = 4;
export const GAP = 8; // distance between the middles of the two coils
const R = roundDiameter(36) / 2;
const E = roundDiameter(22) / 2;
const A = roundDiameter(BIG) / 2;
const B = roundDiameter(SMALL) / 2;
export const endX = R + E;
export const LINK = Math.sqrt(GAP ** 2 - (A + B - 0.4) ** 2);
export const bigCm = baseCm(1, BIG);
export const smallCm = baseCm(1, SMALL);
export const scrollCm = bigCm + LINK + smallCm;
/** Length to cut for one scroll. The bit over is cut off again once the large coil is sewn, so it never ends up in the scroll. */
export const CUT = Math.ceil((scrollCm + 1.5) / 5) * 5;

/** The large coil lies in the notch and touches both discs. */
const nx = ((R + A) ** 2 - (E + A) ** 2 + endX ** 2) / (2 * endX);
const ny = Math.sqrt((R + A) ** 2 - nx ** 2);
const turnTo = (() => {
  // Small coil: touches the big disc, GAP away from the large coil.
  const d = R + B;
  const c = ((R + A) ** 2 + d ** 2 - GAP ** 2) / (2 * (R + A) * d);
  const a = Math.atan2(ny, nx) + Math.acos(c);
  return [d * Math.cos(a), d * Math.sin(a)] as Pt;
})();
const tip = (18 * Math.PI) / 180;
export interface Scroll { a: Pt; b: Pt; mirror: boolean }
const side: Scroll = { a: [nx, ny], b: turnTo, mirror: true };
const end: Scroll = { a: [endX + E + A, 0], b: [endX + E + A + GAP * Math.cos(tip), GAP * Math.sin(tip)], mirror: false };
const turn = (s: Scroll, sx: number, sy: number): Scroll => ({ a: [s.a[0] * sx, s.a[1] * sy], b: [s.b[0] * sx, s.b[1] * sy], mirror: sx * sy < 0 ? !s.mirror : s.mirror });
export const scrolls: Scroll[] = [side, turn(side, -1, 1), turn(side, -1, -1), turn(side, 1, -1), end, turn(end, -1, -1)];
export const total = { length: 2 * (end.b[0] + B), width: 2 * (side.b[1] + B) };

/** Middle line of the cord in a scroll: large coil from its centre, the link, the small coil to its centre. */
export function scrollPath({ a, b, mirror }: Scroll) {
  const m = mirror ? -1 : 1;
  const beta = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const ra = A - 0.2;
  const rb = B - 0.2;
  const out = beta + m * Math.acos((ra + rb) / GAP);
  const coil = (c: Pt, turns: number, from: number): Pt[] => {
    const p: Pt[] = [];
    for (let u = 0.35; u <= turns + 1e-6; u += 0.02) {
      // Clockwise from the middle to the outside, ending where the link leaves.
      const t = u % 1;
      const k = Math.max(0, (t - 0.7) / 0.3);
      const r = Math.min(0.4 * turns - 0.2, (0.4 * (Math.floor(u) + 1 + k * k * (3 - 2 * k)) - 0.2) * Math.min(1, u / 0.5));
      const g = from + m * (turns - u) * 2 * Math.PI;
      p.push([c[0] + r * Math.cos(g), c[1] + r * Math.sin(g)]);
    }
    return p;
  };
  const big = coil(a, BIG, out);
  const small = coil(b, SMALL, out + Math.PI);
  return { big, small, link: [big[big.length - 1], small[small.length - 1]] as Pt[] };
}
const flip = (p: Pt[]): Pt[] => p.map(([x, y]) => [x, -y]);
/** A scroll drawn from above. */
export function scrollSvg(s: Scroll, c: Cord, show: { big?: number; link?: number; small?: number } = {}) {
  const p = scrollPath(s);
  const o = { big: 1, link: 1, small: 1, ...show };
  return cordLine(line(flip(p.link)), c, o.link) + cordLine(line(flip(p.big)), c, o.big) + cordLine(line(flip(p.small)), c, o.small);
}
/** The whole runner from above. `upTo` hides what is not placed yet. */
export function plan(c: { disc: Cord; scroll: Cord } = { disc: "ivory", scroll: "sky" }, upTo = 9, focus = false) {
  const d = (t: typeof mainDisc) => ({ ...t, segs: t.segs.map((s) => ({ ...s, cord: c.disc })) });
  let s = "";
  const o = focus ? 0.55 : 1;
  s += `<g opacity="${o}">${rings(d(mainDisc))}${upTo >= 2 ? rings(d(endDisc), endX) : ""}${upTo >= 3 ? rings(d(endDisc), -endX) : ""}</g>`;
  scrolls.forEach((x, i) => { if (upTo >= 4 + i) s += scrollSvg(x, c.scroll); });
  return s;
}
/** Points where the pieces touch, with y down as in the drawings. */
const at = (p: Pt, q: Pt, r: number): Pt => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + ((q[0] - p[0]) * r) / l, -(p[1] + ((q[1] - p[1]) * r) / l)]; };
const O: Pt = [0, 0];
export const touch = {
  discRight: [R, 0] as Pt,
  discLeft: [-R, 0] as Pt,
  bigMain: at(O, side.a, R),
  bigEnd: at([endX, 0], side.a, E),
  smallMain: at(O, side.b, R),
  tip: [endX + E, 0] as Pt,
};
/** Seam of `len` cm across the line that joins two middles. */
export function seam(p: Pt, dir: number, len: number, a = 0.25) {
  const d: Pt = [Math.cos(dir), Math.sin(dir)];
  return zig([[p[0] - (d[0] * len) / 2, p[1] - (d[1] * len) / 2], [p[0] + (d[0] * len) / 2, p[1] + (d[1] * len) / 2]], a);
}
export const across = (p: Pt, q: Pt) => Math.atan2(-(q[1] - p[1]), q[0] - p[0]) + Math.PI / 2;
export const seams = {
  discRight: seam(touch.discRight, Math.PI / 2, 2),
  discLeft: seam(touch.discLeft, Math.PI / 2, 2),
  bigMain: seam(touch.bigMain, across(O, side.a), 1.4),
  bigEnd: seam(touch.bigEnd, across([endX, 0], side.a), 1.4),
  smallMain: seam(touch.smallMain, across(O, side.b), 1.2),
  tip: seam(touch.tip, Math.PI / 2, 1.4),
};
export const region: Region = [-total.length / 2 - 0.5, -total.width / 2 - 0.5, total.length + 1, total.width + 1].map((v) => Math.round(v * 10) / 10) as Region;
export const sideRegion: Region = [region[0], -1, region[2], 1.4];

const one: Scroll = { a: [0, 0], b: [GAP, 0], mirror: false };
export const oneScroll = one;
export const scrollPart = (c: Cord = "sky"): Drawing =>
  drawing("একটি S-নকশা: বড় ও ছোট পাক", [-A, -A, A + GAP + B, 2 * A], scrollSvg(one, c), [
    { t: "৪.৮", h: [-A, A, A + 1.2], from: 0 },
    { t: "৩.২", h: [GAP - B, GAP + B, A + 1.2], from: 0 },
    { t: "মাঝখান থেকে মাঝখান ৮ সেমি", h: [0, GAP, -A - 1.1], from: 0 },
  ]);
const cm1 = (v: number) => v.toFixed(1).replace(/\.0$/, "").replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);
export const layout = (upTo = 9): Drawing =>
  drawing("জোড়ার নকশা: মাঝখান থেকে মাপ", region, dash(`M${region[0]} 0H${-region[0]}`, 0.16) + plan(undefined, upTo, true) + [-endX, 0, endX].map((x) => `<circle cx="${x}" cy="0" r="0.6" fill="${HEX.mustard}" stroke="#12303f" stroke-width="0.2"/>`).join(""), [
    { t: `${cm1(endX)} সেমি`, h: [0, endX, total.width / 2 + 3], from: 0 },
    { t: `${cm1(endX)} সেমি`, h: [-endX, 0, total.width / 2 + 3], from: 0 },
  ]);

const amount = (c: Cord, v: number) => ({ ivory: 0, mustard: 0, sky: 0, [c]: v }) as Record<Cord, number>;
const twice = (a: Record<Cord, number>) => ({ ivory: a.ivory * 2, mustard: a.mustard * 2, sky: a.sky * 2 });
/** Worked out once and then coloured, so every colour version needs the same amount in total. */
const table = cordTable([["মাঝের বড় চাকতি", amounts.base(mainDisc)], ["দুই পাশের চাকতি", twice(amounts.base(endDisc))], ["ছয়টি S-নকশা", amount("sky", (6 * CUT) / 100)], ["ফিনিশিং ও জোড়া", { ivory: 0.3, mustard: 0, sky: 0.3 }]]);
export const cordsFor = (disc: Cord, scroll: Cord) => {
  return table.map((r) => {
    const v = { ivory: 0, mustard: 0, sky: 0 };
    v[disc] += r.ivory;
    v[scroll] += r.sky;
    return { ...r, ...v };
  });
};
const cord = cordsFor("ivory", "sky");
export const flourish: HandbookProduct = {
  views: [
    drawing("উপরে থেকে", region, pic("flourish", "top", region), [
      { t: `${cm1(total.length)} সেমি`, h: [-total.length / 2, total.length / 2, total.width / 2 + 10.5], from: 0 },
      { t: "২৮.৮", h: [-R, R, total.width / 2 + 2.6], from: 0 },
      { t: "১৭.৬", h: [endX - E, endX + E, total.width / 2 + 2.6], from: 0 },
      { t: `${cm1(total.width)} সেমি`, v: [-total.width / 2, total.width / 2, total.length / 2 + 3], from: 0 },
    ]),
    drawing("নিচে থেকে", region, pic("flourish", "bottom", region), []),
    drawing("পাশে থেকে: পুরোটাই এক কর্ড পুরু", sideRegion, pic("flourish", "side", sideRegion), [{ t: `${cm1(total.length)} সেমি`, h: [-total.length / 2, total.length / 2, 4], from: 0 }]),
  ],
  parts: [basePart(mainDisc, "মাঝের বড় চাকতি: ৩৬ পাক"), basePart(endDisc, "পাশের চাকতি: ২২ পাক, ২টি"), scrollPart(), layout()],
  rowTables: [baseTable(mainDisc, "মাঝের চাকতির প্রতি পাক"), baseTable(endDisc, "পাশের চাকতির প্রতি পাক")],
  cordTable: cord,
  threadM: threadOf(cord),
  quality: commonChecks(0.5, false),
  unsure: [
    "এই রানার এখনো একবারও বানানো হয়নি। ছবিতে মাপ লেখা ছিল না, সব মাপ আমাদের প্রস্তাব।",
    "অংশগুলো শুধু ছোট ছোট জায়গায় ছোঁয়। জোড়া কতটা টেকে, তা আগে নমুনায় দেখতে হবে।",
    "S-নকশার ছোট পাক মাত্র ৩.২ সেমি। এত ছোট গোল মেশিনে ঘোরানো যায় কি না, প্রথমটিতেই বোঝা যাবে।",
    "১০ সারির চওড়া ৪.০ সেমি ধরা। অন্য রকম হলে চাকতির মাপ বদলাবে, তখন জোড়ার নকশাও নতুন করে আঁকতে হবে।",
    "সময়, কর্ড ও সুতা হিসাব করে বের করা, মেপে নয়।",
  ],
  steps: [
    { title: "মাঝের চাকতি শুরু", fields: [], frame: 1 },
    { title: "বড় চাকতি সমতল রেখে বড় করা", fields: [], frame: 2 },
    { title: "একটি S-নকশা", fields: [], frame: 3 },
    { title: "তিন চাকতি এক লাইনে", fields: [], frame: 4 },
    { title: "খাঁজে S-নকশা বসানো", fields: [], frame: 5 },
    { title: "শেষ করা রানার", fields: [], frame: 6 },
  ],
};
export const flourishAdjust = adjustOf(36, null);
