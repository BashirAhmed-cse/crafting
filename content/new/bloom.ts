import { cm } from "@/lib/bn";
import { heightAt } from "@/lib/geometry";
import type { HandbookProduct } from "../handbook";
import type { Cord, Drawing } from "../types";
import { cordLine, dash, HEX, move, num, text, type Pt } from "./draw";
import { cordOn, lenOf, NONE, seamOn, straight, UNSURE } from "./free";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, leaningWall, pic, threadOf, wallPart, wallTable, type Region } from "./spec";

/** Bloom Petal Baskets: two round baskets with an ivory foot, a mustard body and a rim of rounded petals. */
const make = (turns: number, ivory: number, rows: number, petals: number, petalRows: number) => {
  const b = base(0, [["ivory", turns]]);
  const wall = leaningWall(b, [["ivory", ivory], ["mustard", rows]], 0);
  const width = turns * 0.8;
  /** Petal to petal, measured with a tape around the outside. */
  const pitch = (Math.PI * width) / petals;
  const a = pitch / 2 - 0.2;
  const H = petalRows * 0.4;
  const lens = Array.from({ length: petalRows }, (_, i) => Math.round(4 * (a - 0.2) * Math.sqrt(1 - ((0.4 * (i + 0.5)) / (H + 0.15)) ** 2)) / 2);
  const high = heightAt(wall, rows);
  const p = { base: b, wall, width, pitch, a, petals, petalRows, H, lens, ivory, rows, high, total: high + H + 0.4, turns };
  const edge = edgeOf(p, 0);
  return { ...p, petalCm: lens.reduce((x, y) => x + y, 0) + 0.3 * petalRows + 3, edgeCm: (lenOf(edge) + 0.4) * petals + 4, one: lenOf(edge) + 0.4 };
};
type Shape = { pitch: number; a: number; H: number };
/** Middle of the edge cord over one petal, from valley to valley. The rim is at height 0. */
export function edgeOf({ a, H }: Shape, x: number): Pt[] {
  const b = H + 0.2, from = Math.asin(0.2 / b);
  return Array.from({ length: 61 }, (_, i) => { const g = Math.PI - from - ((Math.PI - 2 * from) * i) / 60; return [x + a * Math.cos(g), b * Math.sin(g)]; });
}
export const small = make(25, 14, 36, 6, 11);
export const large = make(32, 20, 54, 7, 12);
export type Basket = typeof small;
/** Rows of one flat petal as separate lines, lowest first. */
export const petalLines = (k: Basket, x = 0): Pt[][] => k.lens.map((l, i) => straight([x - l / 2 + 0.2, 0.4 * (i + 0.5)], [x + l / 2 - 0.2, 0.4 * (i + 0.5)]));

const M = (v: number) => v / 100;
const cord = cordTable([
  ["তলা (ছোট ঝুড়ি)", amounts.base(small.base)],
  ["দেয়াল (ছোট ঝুড়ি)", amounts.wall(small.wall)],
  ["ছোট ঝুড়ির পাপড়ি, ৬টি", { ...NONE, mustard: M(small.petalCm * 6) }],
  ["ছোট ঝুড়ির ঢেউ কিনারা", { ...NONE, mustard: M(small.edgeCm) }],
  ["বড় ঝুড়ির তলা", amounts.base(large.base)],
  ["বড় ঝুড়ির দেয়াল", amounts.wall(large.wall)],
  ["বড় ঝুড়ির পাপড়ি, ৭টি", { ...NONE, mustard: M(large.petalCm * 7) }],
  ["বড় ঝুড়ির ঢেউ কিনারা", { ...NONE, mustard: M(large.edgeCm) }],
  ["ফিনিশিং ও জোড়া", { ...NONE, ivory: 0.4, mustard: 0.8 }],
]);

const C: Cord = "mustard";
const petalSvg = (k: Basket, x: number, rows = k.petalRows) => {
  let s = "";
  for (let i = rows - 1; i >= 0; i--) {
    const y = -0.4 * (i + 0.5), h = k.lens[i] / 2 - 0.2, e = i % 2 ? -1 : 1;
    const up = i < rows - 1 ? `M${x + e * h} ${y}Q${x + e * (h + 0.25)} ${y - 0.2} ${x + e * (k.lens[i + 1] / 2 - 0.2)} ${y - 0.4}` : "";
    s += cordLine(`M${x - h} ${y}H${x + h}${up}`, C);
  }
  return s;
};
export const petalPlan = (k: Basket, rows: number, caption: string): Drawing => drawing(caption, [-k.pitch / 2, -k.H - 0.3, k.pitch, k.H + 0.6], petalSvg(k, 0, rows), [
  { t: `নিচের সারি ${cm(k.lens[0])}`, h: [-k.lens[0] / 2, k.lens[0] / 2, 1.5], from: 0 },
  { t: cm(k.H), v: [-k.H, 0, k.pitch / 2 + 0.9], from: 1 },
]);
/** Paper shape for one petal, with every row line. */
export const petalPaper = (k: Basket): Drawing => {
  const w = k.lens[0] / 2 + 0.05;
  return drawing("কাগজের ছাঁচ: পুরো মাপে আঁকুন", [-k.pitch / 2, -k.H - 0.3, k.pitch, k.H + 0.6], `<path d="M${-w} 0A${w} ${k.H} 0 0 1 ${w} 0Z" fill="#fff" stroke="#12303f" stroke-width="0.12"/>` + k.lens.map((l, i) => (i ? dash(`M${-l / 2} ${-0.4 * i}H${l / 2}`, 0.05) : "")).join("") + dash(`M0 0V${-k.H}`, 0.08), [
    { t: cm(k.lens[0]), h: [-w, w, 1.5], from: 0 },
    { t: cm(k.H), v: [-k.H, 0, k.pitch / 2 + 0.9], from: 0 },
  ]);
};
/** The rim opened out flat: three petals on the last wall rows, seen from outside. */
export const rim = (k: Basket, o: { petals: number; edge?: number; seam?: boolean; marks?: boolean; caption: string }): Drawing => {
  const W = 1.5 * k.pitch, xs = [-1, 0, 1].map((i) => i * k.pitch);
  let s = [0, 1, 2, 3, 4].map((i) => cordLine(`M${-W} ${0.2 + 0.4 * i}H${W}`, C)).join("");
  xs.slice(0, o.petals).forEach((x) => { s += petalSvg(k, x); if (o.seam) s += seamOn(straight([x - k.lens[0] / 2 + 0.2, 0], [x + k.lens[0] / 2 - 0.2, 0])); });
  if (o.edge) { const p = xs.flatMap((x) => edgeOf(k, x)); s += cordOn(p.slice(0, Math.round(p.length * o.edge)), C); }
  if (o.marks) s += [-1.5, -0.5, 0.5, 1.5].map((i) => dash(`M${i * k.pitch} -2V2.6`, 0.12)).join("");
  return drawing(o.caption, [-W - 0.4, -k.H - 0.8, 2 * W + 0.8, k.H + 3], s + (o.petals > 1 && !o.edge && !o.marks ? xs.slice(0, o.petals).map((x, i) => num(x, -k.H / 2, i + 1, 1.1)).join("") : ""), [
    { t: `এক পাপড়ির জায়গা ${cm(k.pitch)}`, h: [-k.pitch / 2, k.pitch / 2, 3.6], from: 2 },
  ]);
};
/** One valley between two petals, enlarged. */
export const valley = (k: Basket): Drawing => {
  const x = k.pitch / 2, b: Region = [-3.6, -3.2, 7.2, 5];
  const inner = [0, 1, 2].map((i) => cordLine(`M-9 ${0.2 + 0.4 * i}H9`, C)).join("") + petalSvg(k, -x) + petalSvg(k, x) + cordOn([...edgeOf(k, -x), ...edgeOf(k, x)], C) + seamOn([...edgeOf({ ...k, a: k.a - 0.2, H: k.H - 0.2 }, -x)].filter((p) => p[1] > 0.3), 0.18) + seamOn([...edgeOf({ ...k, a: k.a - 0.2, H: k.H - 0.2 }, x)].filter((p) => p[1] > 0.3), 0.18);
  return drawing("দুই পাপড়ির মাঝে কর্ড নিচে নেমে মুখ ছোঁয়, আবার ওঠে", b, `<svg x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" viewBox="${b.join(" ")}">${inner}</svg>` + move("M-1.9 -2.5L-0.75 -1", 0.1) + move("M0.75 -1L1.9 -2.5", 0.1), []);
};
/** Marks around the mouth, from above. Back is on top. */
export const around = (k: Basket): Drawing => {
  const r = k.width / 2;
  const at = (i: number): Pt => { const g = Math.PI / 2 - (i * 2 * Math.PI) / k.petals; return [r * Math.cos(g), -r * Math.sin(g)]; };
  return drawing(`উপর থেকে: মুখ সমান ${k.petals === 6 ? "৬" : "৭"} ভাগ`, [-r - 2, -r - 3, 2 * r + 4, 2 * r + 5], `<circle r="${r}" fill="${HEX.mustard}" stroke="#12303f" stroke-width="0.14"/><circle r="${r - 0.9}" fill="#fff" fill-opacity="0.85"/>` + Array.from({ length: k.petals }, (_, i) => { const [x, y] = at(i); return dash(`M${x * 0.82} ${y * 0.82}L${x * 1.1} ${y * 1.1}`, 0.14) + num(x * 0.7, y * 0.7, i + 1, 1); }).join("") + text(0, -r - 1.8, "পেছনের দাগ", 1.4), [
    { t: `ফিতায় প্রতি ভাগ ${cm(k.pitch)}`, h: [-r, r, r + 2.4] },
  ]);
};

/** Places of the two baskets in the pictures. */
export const SX = -14.8;
export const LX = 12;
const T = large.total;
const wide: Region = [-25.4, -T - 0.8, 50.8, T + 1.2].map((v) => Math.round(v * 10) / 10) as Region;
const flat: Region = [-25.4, -13.4, 50.8, 26.8];
const one: Region = [-13.4, wide[1], 26.8, wide[3]];
export const bloomRegions = { front: wide, back: wide, side: one, top: flat, bottom: flat };
const R = bloomRegions;
const S = small.width / 2, L = large.width / 2;
export const bloom: HandbookProduct = {
  views: [
    drawing("সামনে থেকে: ছোট ও বড় ঝুড়ি", R.front, pic("bloom", "front", R.front), [
      { t: `ছোট ${cm(2 * S)}`, h: [SX - S, SX + S, 3], from: 0 }, { t: `বড় ${cm(2 * L)}`, h: [LX - L, LX + L, 3], from: 0 },
      { t: `মোট উচ্চতা ${cm(small.total)}`, v: [-small.total, 0, SX - S - 3], from: SX }, { t: `মোট উচ্চতা ${cm(large.total)}`, v: [-large.total, 0, LX + L + 1.4], from: LX },
    ]),
    drawing("পেছনে থেকে", R.back, pic("bloom", "back", R.back), []),
    drawing("পাশে থেকে: বড় ঝুড়ি", R.side, pic("bloom", "side", R.side), [
      { t: `সাদা অংশ ${cm(large.ivory * 0.4)}`, v: [-large.ivory * 0.4, 0, L + 1.6], from: L }, { t: `দেয়াল ${cm(large.high)}`, v: [-large.high, 0, L + 5], from: L },
    ]),
    drawing("উপরে থেকে", R.top, pic("bloom", "top", R.top), [{ t: cm(2 * S), h: [SX - S, SX + S, 15], from: 0 }, { t: cm(2 * L), h: [LX - L, LX + L, 15], from: 0 }]),
    drawing("নিচে থেকে", R.bottom, pic("bloom", "bottom", R.bottom), []),
  ],
  parts: [
    basePart(small.base, "ছোট ঝুড়ির তলা: ২৫ পাক"), wallPart(small.base, small.wall, "ছোট ঝুড়ির দেয়াল: ৩৬ সারি"), petalPlan(small, 11, "ছোট ঝুড়ির পাপড়ি: ১১ সারি, ৬টি"),
    basePart(large.base, "বড় ঝুড়ির তলা: ৩২ পাক"), wallPart(large.base, large.wall, "বড় ঝুড়ির দেয়াল: ৫৪ সারি"), petalPlan(large, 12, "বড় ঝুড়ির পাপড়ি: ১২ সারি, ৭টি"),
    rim(small, { petals: 3, edge: 1, caption: "মুখ খুলে সোজা করে দেখানো: পাপড়ির চারপাশে একটানা কর্ড" }),
  ],
  rowTables: [baseTable(small.base, "ছোট ঝুড়ির তলার প্রতি পাক"), wallTable(small.wall, "ছোট ঝুড়ির দেয়াল: মাপ মিলানোর টেবিল"), baseTable(large.base, "বড় ঝুড়ির তলার প্রতি পাক"), wallTable(large.wall, "বড় ঝুড়ির দেয়াল: মাপ মিলানোর টেবিল")],
  cordTable: cord,
  threadM: threadOf(cord),
  quality: commonChecks(0.7, true),
  unsure: [
    UNSURE.first,
    "ছবিতে পাপড়ি দেয়ালের সাথে কীভাবে জোড়া, তা দেখা যায় না। পাপড়ি আলাদা বানিয়ে মুখে জোড়া দেওয়া আমাদের প্রস্তাবিত পদ্ধতি, পরীক্ষা হয়নি।",
    "নরম সুতি কর্ডের পাপড়ি নিজে দাঁড়িয়ে থাকবে কি না, একটি পাপড়ি জোড়া দিয়ে আগে দেখতে হবে।",
    "ছবির কর্ড বিনুনির মতো ও শক্ত দেখায়। আমাদের গোল ৪ মিমি কর্ডে বুনন একটু মসৃণ ও দেয়াল নরম হবে।",
    "বড় ঝুড়ির দেয়াল ২১.৬ সেমি উঁচু। শেষের সারিগুলোতে ঝুড়ি মেশিনের পাশে ধরা যায় কি না, দেখে নিতে হবে।",
    UNSURE.ten, UNSURE.sums,
  ],
  steps: [
    { title: "ছোট ঝুড়ির তলার মাঝখান", fields: [], frame: 1 },
    { title: "সাদা তলা, ২৫ পাক", fields: [], frame: 2 },
    { title: "সাদা দেয়াল উঠছে", fields: [], frame: 3 },
    { title: "সাদা থেকে মাস্টার্ড", fields: [], frame: 4 },
    { title: "ছোট ঝুড়ির দেয়াল, ৩৬ সারি", fields: [], frame: 5 },
    { title: "একটি সমতল পাপড়ি", fields: [], frame: 6 },
    { title: "মুখে পাপড়ি বসানো", fields: [], frame: 7 },
    { title: "পাপড়ির ওপর একটানা কিনারা", fields: [], frame: 8 },
    { title: "দুই ঝুড়ির সেট", fields: [], frame: 9 },
  ],
};
export const bloomAdjust = adjustOf(25, 36);
