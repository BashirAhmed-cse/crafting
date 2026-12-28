import { cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Cord, Drawing } from "../types";
import { dash, move, num, pin, text, type Pt } from "./draw";
import { arc, cordOn, flip, lenOf, near, NONE, polar, round1, seamOn, straight, UNSURE, upTo } from "./free";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, pic, rings, threadOf, type Region } from "./spec";

/** Whisker Coaster Set: two round coasters. The last mustard turn and the ivory turn lift off the coil twice and make cat ears. */
export const coil = base(0, [["mustard", 11]]);
export const COIL = 8.8;
export const COUNT = 2;
/** Middle of each ear, in degrees from the right, and how far to each side the cord leaves the circle. */
export const EARS = [135, 45];
export const SPREAD = 36;
const BEND = 1;
const rad = (d: number) => (d * Math.PI) / 180;
/** One turn around the coil at distance `r`, clockwise from the bottom, with two rounded ears. */
export function earRow(r: number): Pt[] {
  const b = BEND + (r - COIL / 2 - 0.2);
  const out: Pt[] = [];
  let g = 270;
  for (const e of EARS) {
    const from = e + SPREAD, to = e - SPREAD;
    if (g - from > 0.01) out.push(...arc([0, 0], r, g, from));
    const c = polar((r - b) / Math.cos(rad(SPREAD)), e);
    const p = polar(b, from, c), q = polar(b, to, c);
    out.push(...straight(polar(r, from), p).slice(1), ...arc(c, b, from, to).slice(1), ...straight(q, polar(r, to)).slice(1));
    g = to;
  }
  out.push(...arc([0, 0], r, g, -90).slice(1));
  return out;
}
export const row1 = earRow(COIL / 2 + 0.2);
export const row2 = earRow(COIL / 2 + 0.6);
const edge = earRow(COIL / 2 + 0.8);
export const row1Cm = lenOf(row1);
export const row2Cm = lenOf(row2);
export const ROUND = COIL + 1.6;
const reach = (p: Pt[]) => Math.max(...p.map(([x, y]) => (x + y) / Math.SQRT2));
export const EAR = reach(edge);
/** Open space between the coil and the inside of the ear. */
export const GAP = reach(row1) - 0.2 - COIL / 2;
export const FEET = 2 * (COIL / 2) * Math.sin(rad(SPREAD));
const xs = edge.map((p) => p[0]), ys = edge.map((p) => p[1]);
export const WIDE = Math.max(...xs) - Math.min(...xs);
export const TALL = Math.max(...ys) - Math.min(...ys);
const n = COUNT;
const cord = cordTable([
  ["গোল কয়েল, ২টি", { ...NONE, mustard: amounts.base(coil).mustard * n }],
  ["কানসহ মাস্টার্ড পাক, ২টি", { ...NONE, mustard: ((row1Cm + 3) * n) / 100 }],
  ["কানসহ সাদা পাক, ২টি", { ...NONE, ivory: ((row2Cm + 6) * n) / 100 }],
  ["ফিনিশিং ও জোড়া", { ...NONE, ivory: 0.1, mustard: 0.1 }],
]);
const G: Region = round1([Math.min(...xs) - 0.5, -Math.max(...ys) - 0.5, WIDE + 1, TALL + 1]);
export const whiskerRegions = { top: G, bottom: G, side: [G[0], -1, G[2], 1.4] as Region };
/** One coaster from above, ears up. */
export const plan = (a = 1, b = 1, inner: Cord = "mustard", outer: Cord = "ivory") => rings({ ...coil, segs: [{ cord: inner, from: 1, to: 11 }] }) + (a ? cordOn(upTo(row1, a), inner) : "") + (b ? cordOn(upTo(row2, b), outer) : "");
export const whole = (caption: string, inner: string, dims: Parameters<typeof drawing>[3] = []): Drawing => drawing(caption, G, inner, dims);
const leave = (e: number, s: 1 | -1) => polar(COIL / 2, e + s * SPREAD);
const markAt = (p: Pt, i: number) => dash(`M${p[0] * 0.8} ${-p[1] * 0.8}L${p[0] * 1.22} ${-p[1] * 1.22}`, 0.11) + num(p[0] * 0.66, -p[1] * 0.66, i, 0.62);
export const marks: Drawing = whole("নিচের জোড়ার উল্টো দিকে দুই কান, প্রতি কানে দুই দাগ", plan(0, 0) + [leave(135, 1), leave(135, -1), leave(45, 1), leave(45, -1)].map((p, i) => markAt(p, i + 1)).join("") + dash("M0 4.2V5.4", 0.12) + text(0, 3.7, "কর্ড এখানে শেষ", 0.6), [{ t: `দাগ থেকে দাগ ${cm(FEET)}`, h: [leave(45, 1)[0], leave(45, -1)[0], -5.9] }]);
const TOP: Region = [-0.6, -6.6, 7, 7];
const [c45] = [polar(EAR - 0.8, 45)];
export const earNear: Drawing = near("কান: দাগ ৩-এ কর্ড গোল ছাড়ে, দাগ ৪-এ আবার ছোঁয়", TOP, plan(0.86, 0), pin(c45[0] + 0.9, -c45[1] - 0.9, c45[0] - 0.5, -c45[1] + 0.5, 0.6) + num(leave(45, 1)[0] - 0.4, -leave(45, 1)[1] + 1, 3, 0.55) + num(leave(45, -1)[0] - 1, -leave(45, -1)[1] + 0.4, 4, 0.55));
const seam1 = [...arc([0, 0], COIL / 2, 45 + SPREAD, 88), ...[]];
export const earSeam: Drawing = near("দাগের আগে ও পরে ১ সেমি তিনবার সেলাই, কানের মাঝে সেলাই নেই", TOP, plan(1, 0), seamOn([...seam1].reverse(), 0.18, 0.2) + seamOn(arc([0, 0], COIL / 2, 45 - SPREAD, -5), 0.18, 0.2));
const between = earRow(COIL / 2 + 0.4);
export const rowTwo: Drawing = near("সাদা কর্ড মাস্টার্ডের গায়ে গায়ে, কানেও সেলাই চলে", TOP, plan(1, 1), seamOn(between.filter(([x, y]) => x > -0.6 && y > -0.2), 0.18, 0.24));
export const bottomNear: Drawing = near("নিচের মাঝখানে সাদা কর্ডের দুই মাথা মুখোমুখি", [-3, 2.6, 6, 3.4], plan(1, 1), `<path d="M0 4.75V5.25" stroke="#12303f" stroke-width="0.12"/>` + seamOn(arc([0, 0], COIL / 2 + 0.4, -102, -78), 0.18, 0.14) + move("M-1.9 5.7L-0.5 5.45", 0.09) + move("M1.9 5.7L0.5 5.45", 0.09));
/** Paper pattern of the inside of the first ear row. */
export const paper: Drawing = whole("কাগজের ছাঁচ: গোল আর দুই কান", `<path d="${flip(earRow(COIL / 2)).map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join("")}Z" fill="#fff" stroke="#12303f" stroke-width="0.09"/><circle r="${COIL / 2}" fill="none" stroke="#12303f" stroke-width="0.07" stroke-dasharray="0.3 0.2"/>` + dash("M0 -5V5M-5 0H5", 0.04), [{ t: `গোল ${cm(COIL)}`, h: [-COIL / 2, COIL / 2, 6.4], from: 0 }]);
export const rowPart: Drawing = whole("কানসহ মাস্টার্ড পাক", `<g opacity="0.3">${plan(0, 0)}</g>` + cordOn(row1, "mustard"));
export const edgePart: Drawing = whole("কানসহ সাদা পাক", `<g opacity="0.3">${plan(1, 0)}</g>` + cordOn(row2, "ivory"));

export const whisker: HandbookProduct = {
  views: [
    drawing("উপরে থেকে", G, pic("whisker", "top", G), [{ t: `গোল অংশ ${cm(ROUND)}`, h: [-ROUND / 2, ROUND / 2, G[1] + G[3] + 0.9], from: 0 }, { t: `লম্বা ${cm(TALL)}`, v: [-Math.max(...ys), -Math.min(...ys), G[0] + G[2] + 0.8], from: 0 }]),
    drawing("নিচে থেকে", G, pic("whisker", "bottom", G), []),
    drawing("পাশে থেকে: এক কর্ড পুরু, সামনে-পেছনেও একই", whiskerRegions.side, pic("whisker", "side", whiskerRegions.side), [{ t: cm(WIDE), h: [Math.min(...xs), Math.max(...xs), 1.6], from: 0 }]),
  ],
  parts: [basePart(coil, "গোল কয়েল: ১১ পাক, ২টি"), rowPart, edgePart, marks],
  rowTables: [baseTable(coil, "কয়েলের প্রতি পাক")],
  cordTable: cord,
  threadM: threadOf(cord),
  quality: commonChecks(0.3, false).map((q) => (q.title.startsWith("আলোতে") ? { title: "গোল অংশে ফাঁক নেই", detail: "শুধু দুই কানে নকশার ফাঁক থাকবে" } : q)),
  unsure: [
    UNSURE.first,
    `কান ছবিতে ছোট ও গোলাটে। ফাঁক ${cm(GAP)} ধরা হয়েছে চোখের আন্দাজে।`,
    "এত ছোট গোলে মেশিনের ফুট ঘোরানো যায় কি না, প্রথম কোস্টারেই বোঝা যাবে।",
    "কানের জায়গায় মাস্টার্ড কর্ড একা থাকে, সাদা কর্ড তাকে ধরে। বারবার ধরলে আকার টেকে কি না, পরীক্ষা হয়নি।",
    "ছবিতে কর্ডের মাথা চামড়ার ট্যাগে ঢাকা। ট্যাগের নিচে জোড়া কেমন, তা দেখা যায় না।",
    "গরম কাপ ও ভেজা গ্লাসের জন্য পরীক্ষা হয়নি। রঙ ওঠে কি না আগে নমুনায় দেখুন।",
    UNSURE.ten, UNSURE.sums,
  ],
  steps: [
    { title: "কয়েলের মাঝখান", fields: [], frame: 1 },
    { title: "গোল কয়েল, ১১ পাক", fields: [], frame: 2 },
    { title: "প্রথম কান", fields: [], frame: 3 },
    { title: "দুই কান, মাস্টার্ড পাক শেষ", fields: [], frame: 4 },
    { title: "সাদা কর্ড কানের বাইরে", fields: [], frame: 5 },
    { title: "শেষ করা দুই কোস্টার", fields: [], frame: 6 },
  ],
};
export const whiskerAdjust = adjustOf(11, null);
