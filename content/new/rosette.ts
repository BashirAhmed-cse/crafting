import { bn, cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { cordLine, dash, HEX, move, num, pin, text, type Pt } from "./draw";
import { cordOn, lenOf, near, NONE, polar, round1, spiral, UNSURE, upTo } from "./free";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, pic, rings, threadOf, type Region } from "./spec";

/** Rosette Petal Tray: a flat coiled base with eight coiled discs standing around it. Every cord makes two discs. */
export const floor = base(0, [["ivory", 28]]);
export const disc = base(0, [["ivory", 13]]);
export const DISCS = 8;
export const PAIRS = 4;
export const DISC = 10.4;
export const FLOOR = 22.4;
export const LEAN = 15;
const rad = (d: number) => (d * Math.PI) / 180;
/** Middle of the lowest cord of a disc, from the middle of the tray, and the height of that cord. */
export const FOOT = FLOOR / 2 + 0.2;
export const UP = DISC / 2 - 0.2;
export const HIGH = 0.2 + UP * Math.cos(rad(LEAN)) + (DISC / 2) * Math.cos(rad(LEAN));
/** Outside of the ring at the top, straight across from the middle of one disc to the opposite one. */
export const TOP = 2 * (FOOT + (UP + DISC / 2) * Math.sin(rad(LEAN)) + 0.2);
export const EDGE = (Math.PI * FLOOR) / DISCS;
const A: Pt = [-DISC / 2, 0], B: Pt = [DISC / 2, 0];
/** Two discs side by side from one cord, seen from the front: out of the left one, over to the right one and in. */
export const pairLink: Pt[] = (() => {
  const a = polar(DISC / 2 - 0.2, 40, A), b = polar(DISC / 2 - 0.2, 220, B);
  const da: Pt = [Math.sin(rad(40)), -Math.cos(rad(40))];
  const k = 2.2;
  return Array.from({ length: 31 }, (_, i) => { const t = i / 30, u = 1 - t; const c: Pt = [a[0] + da[0] * k, a[1] + da[1] * k], d: Pt = [b[0] - da[0] * k, b[1] - da[1] * k]; return [0, 1].map((j) => u ** 3 * a[j] + 3 * u * u * t * c[j] + 3 * u * t * t * d[j] + t ** 3 * b[j]) as Pt; });
})();
export const left = spiral(13, 40, A);
export const right = spiral(13, 220, B);
export const linkCm = lenOf(pairLink);
export const pairCm = Math.ceil((lenOf(left) + lenOf(right) + linkCm) / 5) * 5;
const cord = cordTable([
  ["তলা", amounts.base(floor)],
  ["৮টি গোল চাকতি", { ...NONE, ivory: amounts.base(disc).ivory * DISCS }],
  ["চাকতি থেকে চাকতির জোড়া-কর্ড, ৪টি", { ...NONE, ivory: (4 * (linkCm + 4)) / 100 }],
  ["ফিনিশিং ও জোড়া", { ...NONE, ivory: 0.4 }],
]);
const W: Region = [-DISC - 0.6, -DISC / 2 - 0.6, 2 * DISC + 1.2, DISC + 1.2];
export const pair = (caption: string, a: number, b: number, extra = "", dims: Parameters<typeof drawing>[3] = [], link = b >= 1): Drawing => {
  // The cord that is not coiled yet hangs loose.
  const tail: Pt[] = a >= 1 && !link ? [...pairLink.slice(0, 8), [0.6, -3.2], [2.4, -4.6], ...(b ? [] : [[8, -4.6] as Pt])] : [];
  return drawing(caption, W, (tail.length ? cordOn(tail, "ivory", 0.8) : "") + cordOn(upTo(left, a), "ivory") + (b ? cordOn(upTo(right, b), "ivory") : "") + (link ? cordOn(pairLink, "ivory") : "") + extra, dims);
};
export const pairPart = pair("এক কর্ডে দুই চাকতি: মোট ৪ জোড়া", 1, 1, "", [{ t: cm(DISC), h: [-DISC, 0, 7.4], from: 0 }, { t: `দুই চাকতি ${cm(2 * DISC)}`, h: [-DISC, DISC, 10], from: 0 }]);
export const linkNear: Drawing = near("কর্ড বাঁ চাকতির ওপর থেকে নেমে ডান চাকতির নিচ দিয়ে ঢোকে", [-4, -4, 8, 8], cordOn(left, "ivory") + cordOn(right, "ivory") + cordOn(pairLink, "ivory"), move("M-1.9 -3.4Q-0.2 -1.8 -0.1 0T1.9 3.4", 0.13));
const r = FLOOR / 2;
const spot = (i: number, d: number): Pt => polar(d, 90 - 22.5 - i * 45);
/** The base from above with the eight places. Back is on top. */
export const marks: Drawing = drawing("তলা উপর থেকে: ৮ ভাগ, প্রতি জোড়ার জন্য ২ ভাগ", [-r - 3, -r - 3, 2 * r + 6, 2 * r + 6], rings(floor) + Array.from({ length: 8 }, (_, i) => { const [x, y] = polar(1, 90 - i * 45); return dash(`M${x * (r - 2.4)} ${-y * (r - 2.4)}L${x * (r + 1.8)} ${-y * (r + 1.8)}`, i % 2 ? 0.09 : 0.24); }).join("") + Array.from({ length: 8 }, (_, i) => { const [x, y] = spot(i, r - 3.4); return num(x, -y, i + 1, 1.5); }).join("") + text(0, -r - 2.2, "পেছনে", 1.3), [{ t: `কিনারা ধরে প্রতি ভাগ ${cm(EDGE)}`, h: [-r, r, r + 3.4], from: 0 }]);
/** From above, discs drawn as leaning bars. */
export const ring = (upto: number, caption: string, extra = ""): Drawing => {
  const bar = (i: number) => { const g = 90 - 22.5 - i * 45, c = polar(FOOT + UP * Math.sin(rad(LEAN)), g), t = polar(1, g - 90); const h = DISC / 2 - 0.2; return `<g stroke-linecap="round"><path d="M${c[0] - t[0] * h} ${-(c[1] - t[1] * h)}L${c[0] + t[0] * h} ${-(c[1] + t[1] * h)}" stroke="#12303f" stroke-width="2"/><path d="M${c[0] - t[0] * h} ${-(c[1] - t[1] * h)}L${c[0] + t[0] * h} ${-(c[1] + t[1] * h)}" stroke="${HEX.ivory}" stroke-width="1.7"/></g>`; };
  const k = TOP / 2 + 1.4;
  return drawing(caption, [-k, -k, 2 * k, 2 * k], rings(floor) + Array.from({ length: upto }, (_, i) => bar(i)).join("") + Array.from({ length: upto }, (_, i) => { const [x, y] = spot(i, r - 2.4); return num(x, -y, i + 1, 1.4); }).join("") + extra, []);
};
const joint = (i: number) => { const [x, y] = polar(FOOT + 2.4, 90 - i * 45); return `<circle cx="${x}" cy="${-y}" r="1.3" fill="none" stroke="#12303f" stroke-width="0.32"/>`; };
export const sideJoints = ring(8, "গোল দাগ: পাশাপাশি চাকতির ৮টি জোড়া", Array.from({ length: 8 }, (_, i) => joint(i)).join(""));
/** One disc on the edge of the base, from inside. */
const F: Region = [-6.2, -DISC - 0.6, 12.4, DISC + 3];
const onEdge = (extra: string) => rings(disc, 0, -DISC / 2) + `<g>${[0, 1, 2, 3].map((i) => cordLine(`M-9 ${0.4 + i * 0.4}H9`, "ivory")).join("")}</g>` + extra;
export const footSeam: Drawing = near("ভেতর থেকে: চাকতির নিচের কর্ড তলার শেষ কর্ডের সাথে ৪ সেমি জোড়া", F, onEdge(Array.from({ length: 9 }, (_, i) => `<path d="M${-1.8 + i * 0.45} -0.5L${-1.7 + i * 0.45} 0.5" stroke="#12303f" stroke-width="0.13" stroke-linecap="round"/>`).join("")), "", [{ t: "৪ সেমি", h: [-2, 2, 4], from: 0.6 }]);
export const pinned: Drawing = near("চাকতির মাঝ দাগের মাঝখানে, দুটি পিন", F, onEdge(pin(-1.5, -1.6, -1.2, 0.9, 1) + pin(1.5, -1.6, 1.2, 0.9, 1) + dash("M0 -10.8V2.2", 0.09)));
/** Section: the disc stands beside the edge of the base and leans out. */
export const cut: Drawing = (() => {
  const s = Math.sin(rad(LEAN)), c = Math.cos(rad(LEAN));
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="0.2" fill="${HEX.ivory}" stroke="#12303f" stroke-width="0.06"/>`;
  let d = "";
  for (let i = 0; i < 26; i++) d += dot(FOOT + 0.4 * i * s, -0.2 - 0.4 * i * c) + dot(-FOOT - 0.4 * i * s, -0.2 - 0.4 * i * c);
  for (let i = 0; i < 28; i++) d += dot(0.2 + 0.4 * i, -0.2) + dot(-0.2 - 0.4 * i, -0.2);
  return drawing("কাটা দৃশ্য: চাকতি তলার কিনারার পাশে, একটু বাইরে হেলানো", [-TOP / 2, -HIGH, TOP, HIGH], d + dash(`M${FOOT} 0V${-HIGH}`, 0.08) + text(FOOT - 1.8, -HIGH + 1.4, `${bn(LEAN)}°`, 1.3), [
    { t: `তলা ${cm(FLOOR)}`, h: [-FLOOR / 2, FLOOR / 2, 2], from: 0 }, { t: `ওপরে ${cm(TOP)}`, h: [-TOP / 2, TOP / 2, -HIGH - 1.6], from: -HIGH }, { t: cm(HIGH), v: [-HIGH, 0, TOP / 2 + 1.6], from: FOOT },
  ]);
})();
export const sideSeam: Drawing = near("দুই চাকতির ছোঁয়ার জায়গায় ৩ সেমি ফোঁড়", [-4, -4, 8, 8], rings(disc, -DISC / 2, 0) + rings(disc, DISC / 2, 0) + Array.from({ length: 7 }, (_, i) => `<path d="M-0.45 ${-1.45 + i * 0.45}L0.45 ${-1.25 + i * 0.45}" stroke="#12303f" stroke-width="0.13" stroke-linecap="round"/>`).join(""), "", [{ t: "৩ সেমি", v: [-1.5, 1.5, 4.6], from: 0.4 }]);

const K = TOP / 2 + 0.9;
const front = round1([-K, -HIGH - 0.6, 2 * K, HIGH + 1]);
const flat = round1([-K, -K, 2 * K, 2 * K]);
export const rosetteRegions = { front, back: front, side: front, top: flat, bottom: flat };
export const rosette: HandbookProduct = {
  views: [
    drawing("সামনে থেকে", front, pic("rosette", "front", front), [{ t: `উচ্চতা ${cm(HIGH)}`, v: [-HIGH, 0, K + 1.4], from: 0 }, { t: `তলা ${cm(FLOOR)}`, h: [-FLOOR / 2, FLOOR / 2, 2.6], from: 0 }]),
    drawing("পেছনে থেকে", front, pic("rosette", "back", front), []),
    drawing("পাশে থেকে", front, pic("rosette", "side", front), []),
    drawing("উপরে থেকে", flat, pic("rosette", "top", flat), [{ t: `ওপরে ${cm(TOP)}`, h: [-TOP / 2, TOP / 2, K + 1.8], from: 0 }]),
    drawing("নিচে থেকে", flat, pic("rosette", "bottom", flat), []),
  ],
  parts: [basePart(floor, "গোল তলা: ২৮ পাক"), pairPart, basePart(disc, "একটি চাকতি: ১৩ পাক, মোট ৮টি"), cut, marks],
  rowTables: [baseTable(floor), baseTable(disc, "প্রতি চাকতির পাক")],
  cordTable: cord,
  threadM: threadOf(cord),
  quality: commonChecks(0.7, true),
  unsure: [
    UNSURE.first,
    "ছবিতে পাশাপাশি চাকতির মাঝে একটানা কর্ড দেখা যায়। কোন কোন চাকতি জোড়ায় জোড়ায় বাঁধা, সব জায়গায় স্পষ্ট নয়। আমরা দুইটি করে চার জোড়া ধরেছি।",
    "চাকতি তলার সাথে কীভাবে আটকানো, তা ছবিতে দেখা যায় না। হাতে সেলাই করা আমাদের প্রস্তাব, পরীক্ষা হয়নি।",
    "চাকতি দাঁড়িয়ে থাকে শুধু ১৬টি ছোট জোড়ার ওপর। ভারী জিনিস রাখলে বাইরে হেলে যেতে পারে।",
    "চাকতি সমতল, তলার কিনারা গোল। তাই জোড়ার জায়গা মাত্র ৪ সেমির মতো।",
    "ছবির কর্ড আমাদেরটির চেয়ে মোটা, তাতে কম পাকেই চাকতি হয়েছে। একই অনুপাত রাখতে আমাদের পাক বেশি।",
    UNSURE.ten, UNSURE.sums,
  ],
  steps: [
    { title: "তলার মাঝখান", fields: [], frame: 1 },
    { title: "গোল তলা, ২৮ পাক", fields: [], frame: 2 },
    { title: "প্রথম চাকতি, লম্বা কর্ডসহ", fields: [], frame: 3 },
    { title: "এক কর্ডে দুই চাকতি", fields: [], frame: 4 },
    { title: "প্রথম জোড়া তলার কিনারায়", fields: [], frame: 5 },
    { title: "আট চাকতি দাঁড়িয়ে", fields: [], frame: 6 },
    { title: "শেষ করা ট্রে", fields: [], frame: 7 },
  ],
};
export const rosetteAdjust = adjustOf(28, null);
