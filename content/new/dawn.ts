import { cm } from "@/lib/bn";
import { baseSize, heightAt } from "@/lib/geometry";
import type { HandbookProduct } from "../handbook";
import type { Cord, Drawing, Palette } from "../types";
import { cordLine, dash, HEX, move, num, pin, pointer, text } from "./draw";
import { adjustOf, amounts, base, basePart, baseTable, basketRegions, commonChecks, cordTable, drawing, leaningWall, pic, rings, threadOf, wallTable } from "./spec";

/**
 * Dawn Tissue Cover: an oval roof that starts around an open slot, and a straight wall.
 * It is sewn like a basket, roof on the table, and turned over at the end.
 */
export const OPEN = 1.2; // half the width of the slot
export const STRAIGHT = 13;
export const roof = base(STRAIGHT, [["ivory", 18]], OPEN);
export const dawnWall = leaningWall(roof, [["ivory", 12], ["mustard", 24]], 0);
export const size = baseSize(roof);
export const HIGH = heightAt(dawnWall, 24);
export const SLOT = { length: STRAIGHT + 2 * OPEN, width: 2 * OPEN };
/** Free room inside: one cord is lost on each side and one at the top. */
export const ROOM = { length: size.length - 0.8, width: size.width - 0.8, height: HIGH - 0.4 };
/** The largest box we plan for. Its corners must stay inside the rounded ends. */
export const BOX = { length: 23, width: 12, height: 9 };

const S = STRAIGHT / 2;
const st = (r: number) => `M${-S} ${-r}H${S}A${r} ${r} 0 0 1 ${S} ${r}H${-S}A${r} ${r} 0 0 1 ${-S} ${-r}Z`;
const outline = (r: number, fill = "none", w = 0.12) => `<path d="${st(r)}" fill="${fill}" stroke="#12303f" stroke-width="${w}"/>`;

const cord = cordTable([
  ["ছাদ (চেরা ওপর)", amounts.base(roof)],
  ["বডি (দেয়াল)", amounts.wall(dawnWall)],
  ["ফিনিশিং ও জোড়া", { ivory: 0.2, mustard: 0.2, sky: 0 }],
]);

/** The finished wall, roof side up. `from` marks nothing; colours can be changed for the colour sets. */
const wallUp = (top: Cord, low: Cord) =>
  Array.from({ length: 24 }, (_, i) => `<rect x="${-size.length / 2}" y="${(-HIGH + 0.4 * i).toFixed(2)}" width="${size.length}" height="0.4" fill="${HEX[i < 12 ? top : low]}" stroke="#12303f" stroke-opacity="0.5" stroke-width="0.05"/>`).join("");
const L = size.length / 2;
const W = size.width / 2;
const wall: Drawing = drawing("দেয়াল, ব্যবহারের সময় যেমন থাকবে: ওপরে ১২ সারি সাদা, নিচে ১২ সারি মাস্টার্ড", [-L, -HIGH, 2 * L, HIGH], wallUp("ivory", "mustard"), [
  { t: cm(size.length), h: [-L, L, 2.7], from: 0 },
  { t: cm(HIGH), v: [-HIGH, 0, L + 2.4], from: L },
]);
export const slot: Drawing = drawing("ছাদ ও মাঝের চেরা মুখ", [-L, -W, 2 * L, 2 * W], rings(roof), [
  { t: `চেরা মুখ ${cm(SLOT.length)}`, h: [-SLOT.length / 2, SLOT.length / 2, -W - 2.2], from: 0 },
  { t: cm(size.length), h: [-L, L, W + 2.4], from: 0 },
  { t: cm(size.width), v: [-W, W, L + 2.4], from: 0 },
]);
export const card: Drawing = drawing("শক্ত কাগজের ছাঁচ", [-S - OPEN - 0.5, -OPEN - 1, 2 * (S + OPEN) + 1, 2 * OPEN + 2], outline(OPEN, "#fff", 0.1) + dash(`M0 ${-OPEN}V${OPEN}`, 0.07) + text(0, 0.95, "পেছনের মাঝখান ওপরে", 0.85), [
  { t: cm(SLOT.length), h: [-S - OPEN, S + OPEN, OPEN + 2], from: 0 },
  { t: cm(SLOT.width), v: [-OPEN, OPEN, S + OPEN + 1.5], from: S },
]);
const r1 = OPEN + 0.2;
/** Cord laid once round the card, starting at the middle of the back. */
export const wrap: Drawing = drawing("ছাঁচ ঘিরে প্রথম পাক, উপর থেকে", [-S - 3, -4, 2 * S + 8, 8],
  outline(OPEN, "#fff", 0.08) + cordLine(`M0 ${-r1}H${S}A${r1} ${r1} 0 0 1 ${S} ${r1}H${-S}A${r1} ${r1} 0 0 1 ${-S} ${-r1}H${-0.9}Q-0.4 ${-r1} 0 ${-r1 - 0.4}H${S + 3.4}`, "ivory") +
    num(0, -r1 + 1.05, 1, 0.8) + pointer(`M2 ${-r1 - 1.5}H5`) + text(3.4, -r1 - 1.9, "এদিকে যাবে", 1) + text(0, 3.4, "১ = পেছনের মাঝখান, এখান থেকে শুরু", 1), []);
const pins4 = [-S + 0.6, S - 0.6].flatMap((x) => [[x, -1], [x, 1]] as const);
export const pinned: Drawing = drawing("দুই পাক পাশাপাশি, চার জায়গায় পিন", [-S - 3, -4, 2 * S + 6, 8],
  rings({ ...roof, turns: 2, segs: [{ cord: "ivory", from: 1, to: 2 }] }) + pins4.map(([x, s]) => pin(x, s * 2.9, x, s * 1.1, 0.8)).join(""), []);
export const twice: Drawing = drawing("চেরা মুখের চারপাশে দ্বিতীয়বার সেলাই", [-S - 4, -4.5, 2 * S + 8, 9],
  rings({ ...roof, turns: 4, segs: [{ cord: "ivory", from: 1, to: 4 }] }) + `<path d="${st(OPEN + 0.4)}" fill="none" stroke="#12303f" stroke-width="0.2" stroke-dasharray="0.3 0.18"/>` + move(`M-2 ${-OPEN - 2.3}H3`, 0.2) + text(0.6, 3.9, "১ ও ২ নম্বর পাকের মাঝের খাঁজ", 1), []);
/** The box inside the cover, from above. */
export const fit: Drawing = drawing("উপর থেকে: কভারের ভেতরে বাক্স", [-L, -W, 2 * L, 2 * W],
  outline(W, HEX.ivory) + outline(ROOM.width / 2, "#fff") + `<rect x="${-BOX.length / 2}" y="${-BOX.width / 2}" width="${BOX.length}" height="${BOX.width}" fill="#6fb2dc" fill-opacity="0.35" stroke="#12303f" stroke-width="0.12"/>` + text(0, 0.4, "টিস্যুর বাক্স", 1.3), [
    { t: `বাক্স ${cm(BOX.length)} পর্যন্ত`, h: [-BOX.length / 2, BOX.length / 2, W + 2.4], from: 0 },
    { t: `${cm(BOX.width)} পর্যন্ত`, v: [-BOX.width / 2, BOX.width / 2, L + 2.4], from: BOX.length / 2 },
  ]);
/** Turning the piece over: before and after. */
const mini = (x: number, up: boolean) => {
  const c = up ? ["ivory", "mustard"] : ["mustard", "ivory"];
  return `<g transform="translate(${x} 0)"><rect x="-5" y="-6" width="10" height="3" fill="${HEX[c[0] as Cord]}" stroke="#12303f" stroke-width="0.14"/><rect x="-5" y="-3" width="10" height="3" fill="${HEX[c[1] as Cord]}" stroke="#12303f" stroke-width="0.14"/></g>`;
};
export const turnOver: Drawing = drawing("সেলাইয়ের সময় উল্টো, ব্যবহারের সময় সোজা", [-15, -9.5, 30, 13],
  `<path d="M-14.5 0.1H14.5" stroke="#12303f" stroke-width="0.24"/>` + mini(-8.5, false) + mini(8.5, true) + move("M-2.2 -5.2C-1 -8 1 -8 2.4 -5.4", 0.24) + text(-8.5, 1.7, "ছাদ নিচে", 1.2) + text(8.5, 1.7, "ছাদ ওপরে", 1.2) + text(-8.5, -6.7, "খোলা দিক", 1.1) + text(8.5, -6.7, "চেরা মুখ", 1.1), []);

const R = basketRegions(roof, dawnWall);
const g = 2.7;
export const dawn: HandbookProduct = {
  views: [
    drawing("সামনে থেকে", R.front, pic("dawn", "front", R.front), [{ t: cm(size.length), h: [-L, L, g], from: 0 }, { t: cm(HIGH), v: [0, -HIGH, L + g], from: L }]),
    drawing("পেছনে থেকে", R.back, pic("dawn", "back", R.back), [{ t: cm(HIGH), v: [0, -HIGH, L + g], from: L }]),
    drawing("পাশে থেকে", R.side, pic("dawn", "side", R.side), [{ t: cm(size.width), h: [-W, W, g], from: 0 }]),
    drawing("উপরে থেকে", R.top, pic("dawn", "top", R.top), [{ t: cm(size.length), h: [-L, L, W + g], from: 0 }, { t: `চেরা মুখ ${cm(SLOT.length)}`, h: [-SLOT.length / 2, SLOT.length / 2, -W - 1.6], from: 0 }, { t: cm(size.width), v: [-W, W, L + g], from: 0 }]),
    drawing("নিচে থেকে, তলা খোলা", R.bottom, pic("dawn", "bottom", R.bottom), [{ t: `ভেতরে ${cm(ROOM.length)}`, h: [-ROOM.length / 2, ROOM.length / 2, W + g], from: 0 }]),
  ],
  parts: [{ ...basePart(roof, "ছাদ: চেরা মুখ ঘিরে ১৮ পাক"), ...slot, caption: "ছাদ: চেরা মুখ ঘিরে ১৮ পাক" }, wall],
  rowTables: [baseTable(roof, "ছাদের প্রতি পাক, মাঝের চেরা মুখসহ মাপ"), wallTable(dawnWall)],
  cordTable: cord,
  threadM: threadOf(cord),
  quality: commonChecks(0.5, true),
  unsure: [
    "এই কভার এখনো একবারও বানানো হয়নি। ছবিতে কোনো মাপ লেখা ছিল না, তাই সব মাপ আমাদের প্রস্তাব।",
    "মাঝখানে ফাঁকা রেখে কয়েল শুরু করার নিয়মটি হ্যান্ডবুকে নেই। এটি আমাদের প্রস্তাব, আগে ছোট নমুনায় করুন।",
    "টিস্যুর বাক্সের মাপ এক এক কোম্পানির এক এক রকম। কর্ড কাটার আগে আপনার বাক্স মাপুন।",
    "চেরা মুখ দিয়ে টিস্যু সহজে বেরোয় কি না, তা পরীক্ষা হয়নি।",
    "১০ সারির চওড়া ৪.০ সেমি ধরা হয়েছে। আপনার মেশিনে অন্য রকম হলে পাক ও সারির সংখ্যা বদলাবে।",
    "সময়, কর্ড ও সুতা হিসাব করে বের করা, মেপে নয়।",
  ],
  steps: [
    { title: "চেরা মুখ ঘিরে প্রথম দুই পাক", fields: [], frame: 1 },
    { title: "চেরা মুখসহ ছাদ, ৬ পাক", fields: [], frame: 2 },
    { title: "পুরো ছাদ, ১৮ পাক", fields: [], frame: 3 },
    { title: "ছাদ থেকে দেয়াল ওঠা শুরু", fields: [], frame: 4 },
    { title: "পেছনে সাদা থেকে মাস্টার্ড", fields: [], frame: 5 },
    { title: "দেয়াল শেষ, এখনো উল্টো", fields: [], frame: 6 },
    { title: "খোলা দিকের কিনারা ও শেষ মাথা", fields: [], frame: 7 },
    { title: "উল্টে সোজা করা কভার", fields: [], frame: 8 },
  ],
};
export const dawnAdjust = adjustOf(18, 24);

const sets: { name: string; note: string; top: Cord; low: Cord }[] = [
  { name: "ওপরে সাদা, নিচে মাস্টার্ড", note: "উষ্ণ ও উজ্জ্বল। আপনার ছবির মতো, গাইডের মূল সাজ।", top: "ivory", low: "mustard" },
  { name: "ওপরে সাদা, নিচে নীল", note: "ঠান্ডা ও পরিষ্কার। বাথরুমে মানায়।", top: "ivory", low: "sky" },
  { name: "ওপরে নীল, নিচে সাদা", note: "রঙ ওপরে, নিচে হালকা।", top: "sky", low: "ivory" },
];
export const dawnPalettes: Palette[] = sets.map((x) => {
  const b = { ...roof, segs: [{ ...roof.segs[0], cord: x.top }] };
  const w = { ...dawnWall, segs: dawnWall.segs.map((s, i) => ({ ...s, cord: i ? x.low : x.top })) };
  const sum = cordTable([["ছাদ", amounts.base(b)], ["দেয়াল", amounts.wall(w)]]).at(-1)!;
  return { name: x.name, note: x.note, draw: drawing(x.name, [-L, -W - HIGH - 2, 2 * L, 2 * W + HIGH + 2], `<g transform="translate(0 ${-W - 1.5})">${wallUp(x.top, x.low)}</g>${rings(b)}`, []), cords: { ivory: sum.ivory, mustard: sum.mustard, sky: sum.sky } };
});
