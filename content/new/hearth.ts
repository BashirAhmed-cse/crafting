import { cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { archOf, capCut, handCm, handPart, handSvg, only, strapCm, UNSURE, vesselArt, type Hand, type Strap } from "./cot";
import { HEX, num } from "./draw";
import { stripPlanOf } from "./free";
import { tallRegions, view } from "./round";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, leaningWall, threadOf, wallPart, wallTable } from "./spec";

/** Hearth Lidded Basket: a wide round basket with a black foot and thin black lines, two side handles and a lid over the outside. Sizes are written on the photo. */
export const ROWS = 95, HIGH = 38, WIDE = 52;
export const hearthBase = base(0, [["black", 65]]);
export const hearthWall = leaningWall(hearthBase, [["black", 25], ["khaki", 28], ["black", 30], ["khaki", 35], ["black", 37], ["khaki", 41], ["black", 43], ["khaki", ROWS]], 0);
export const lid = base(0, [["khaki", 67]]), lidWall = leaningWall(lid, [["khaki", 7]], 0);
/** Only the lowest `sewn` cm of each leg is on the wall: the lid slides down between wall and handle. */
export const HAND: Hand = { span: 12, depth: 9.5, above: 3.5, rows: 4, cord: "khaki" }, SEWN = 5.5;
export const LOOP: Strap = { len: 12, rows: 4, foot: 2.5, gap: 3, cord: "khaki" };
const cord = cordTable([
  ["তলা", amounts.base(hearthBase)], ["বডি (দেয়াল)", amounts.wall(hearthWall)], ["ঢাকনার ওপর", amounts.base(lid)], ["ঢাকনার কিনারা", amounts.wall(lidWall)],
  ["দুই পাশের হাতল", only({ khaki: (2 * handCm(HAND)) / 100 })], ["ঢাকনার লুপ", only({ khaki: strapCm(LOOP) / 100 })], ["ফিনিশিং ও জোড়া", only({ black: 1, khaki: 1.5 })],
]);
export const TOP = HIGH + 0.4 + archOf(LOOP).high + 0.4;
export const hearthRegions = tallRegions(hearthBase, hearthWall, TOP - HIGH + 1, 2.4);
/** The handle on the side wall: the lowest part is sewn, the lid passes behind the rest. */
export const handlePlace = (stage: 0 | 1 | 2): Drawing => {
  const row = (i: number) => hearthWall.segs.find((s) => 95 - i >= s.from && 95 - i <= s.to)!.cord;
  const rows = Array.from({ length: 30 }, (_, i) => `<rect x="-12" y="${0.4 * i}" width="24" height="0.4" fill="${HEX[row(i)]}" stroke="#12303f" stroke-opacity="0.25" stroke-width="0.05"/>`).join("");
  const y = HAND.depth - SEWN, box = [-1, 1].map((e) => { const x = (e * HAND.span) / 2, a = x - 0.6, b = x + 0.6; return `<path d="M${a} ${y + 0.3}H${b}V${HAND.depth - 0.3}H${a}ZL${b} ${HAND.depth - 0.3}M${b} ${y + 0.3}L${a} ${HAND.depth - 0.3}" fill="none" stroke="#a02c2c" stroke-width="0.2"/>`; }).join("");
  const feet = [-1, 1].map((e) => `<rect x="${(e * HAND.span) / 2 - 0.8}" y="${y}" width="1.6" height="${SEWN}" fill="none" stroke="#12303f" stroke-width="0.16" stroke-dasharray="0.5 0.35"/>`).join("");
  return drawing(stage === 2 ? "শুধু নিচের অংশে চারকোনা ঘর ও ক্রস" : stage ? "হাতল দাগে বসানো" : "পাশের দেয়ালে দুই পায়ের জায়গা", [-12, stage ? -HAND.above - 1 : -0.4, 24, 12.4 + (stage ? HAND.above + 0.6 : 0)], rows + (stage ? handSvg(HAND) : "") + (stage === 2 ? box : feet) + num(-HAND.span / 2 - 2.2, y + 2.7, 1, 1) + num(HAND.span / 2 + 2.2, y + 2.7, 2, 1), [
    { t: cm(HAND.span), h: [-HAND.span / 2, HAND.span / 2, 13.4], from: HAND.depth }, { t: `সেলাই ${cm(SEWN)}`, v: [y, HAND.depth, 13], from: 7 }, { t: `খোলা ${cm(y)}`, v: [0, y, -14.6], from: -7 },
  ]);
};
/** Section: wall, lid edge, handle. */
export const handleCut: Drawing = (() => {
  const dot = (x: number, yy: number, c: "khaki" | "black") => `<circle cx="${x}" cy="${yy}" r="0.42" fill="${HEX[c]}" stroke="#12303f" stroke-width="0.1"/>`;
  let s = ""; for (let i = 0; i < 9; i++) s += dot(-6.8 + 0.82 * i, -0.45, "khaki");
  for (let i = 0; i < 7; i++) s += dot(0.6, -0.45 + 0.86 * i, "khaki");
  for (let i = 0; i < 15; i++) s += dot(-0.5, 0.42 + 0.86 * i, "khaki");
  s += `<path d="M0.6 12.4L0.6 7.6Q1.9 6.4 1.9 4.4V-3" fill="none" stroke="#12303f" stroke-width="1"/><path d="M0.6 12.4L0.6 7.6Q1.9 6.4 1.9 4.4V-3" fill="none" stroke="${HEX.khaki}" stroke-width="0.76"/><path d="M-0.9 8.4H1.1M-0.9 11.8H1.1" stroke="#a02c2c" stroke-width="0.22"/>`;
  return drawing("কাটা দৃশ্য: ঢাকনার কিনারা দেয়াল ও হাতলের মাঝে নামে", [-7.6, -3.4, 16, 17], s + `<text x="-4" y="-1.4" font-size="1" text-anchor="middle">ঢাকনা</text><text x="-1.4" y="10" font-size="1" text-anchor="end">দেয়াল</text><text x="2.9" y="1.4" font-size="1">হাতল</text><text x="1.6" y="10.4" font-size="0.9">সেলাই শুধু এখানে</text>`, []);
})();
export const fitCut = capCut("khaki", "khaki", 2.4);
const M = WIDE / 2, L = 53.6 / 2, g = 5;
export const hearth: HandbookProduct = {
  views: [
    view("hearth", "front", "সামনে থেকে, ঢাকনাসহ", hearthRegions.front, [{ t: "৫২ সেমি (২০.৫ ইঞ্চি)", h: [-M, M, g], from: 0 }, { t: "৩৮ সেমি (১৫ ইঞ্চি)", v: [0, -HIGH, M + 2 + g], from: M }]),
    view("hearth", "back", "পেছনে থেকে", hearthRegions.back, [{ t: `লুপসহ ${cm(TOP)}`, v: [0, -TOP, M + 2 + g], from: 0 }]),
    view("hearth", "side", "পাশে থেকে, হাতলের দিক", hearthRegions.side, [{ t: cm(HAND.span), h: [-HAND.span / 2, HAND.span / 2, g], from: -HIGH + HAND.depth }]),
    view("hearth", "top", "উপরে থেকে", hearthRegions.top, [{ t: `ঢাকনা ${cm(53.6)}`, h: [-L, L, L + g], from: 0 }]),
    view("hearth", "bottom", "নিচে থেকে", hearthRegions.bottom, [{ t: cm(WIDE), h: [-M, M, L + g], from: 0 }]),
  ],
  parts: [basePart(hearthBase, "তলা: ৬৫ পাক"), wallPart(hearthBase, hearthWall, "দেয়াল: ৯৫ সারি, কালো ও খাকি"), wallPart(lid, lidWall, "ঢাকনার কিনারা, উল্টো করে: ৭ সারি"), handPart(HAND, "পাশের হাতল: ৪ সারি"), stripPlanOf(LOOP.len, LOOP.rows, LOOP.cord, "ঢাকনার লুপ: ৪ সারি")],
  rowTables: [baseTable(hearthBase), wallTable(hearthWall), baseTable(lid, "ঢাকনার প্রতি পাক"), wallTable(lidWall, "ঢাকনার কিনারা")], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(1, true),
  unsure: ["এটি এখনো একবারও বানানো হয়নি। চওড়া ২০.৫ ইঞ্চি ও উচ্চতা ১৫ ইঞ্চি ছবিতে লেখা। বাকি সব আমাদের হিসাব।", "খুব বড় ঝুড়ি। ৫২ সেমি চওড়া তলা ও ৩৮ সেমি দেয়াল মেশিনের হাতার নিচে ঘোরানো যাবে কি না, আগে কার্ডবোর্ডের গোল দিয়ে দেখুন।", "ঢাকনা আর হাতলের মাঝে জায়গা খুব কম। হাতল আগে পিন দিয়ে বসিয়ে ঢাকনা পরিয়ে দেখুন।", "ভরা অবস্থায় হাতল ধরে তুলবেন না, যতক্ষণ ওজনের পরীক্ষা না হয়।", UNSURE.ten, UNSURE.sums],
  steps: [{ title: "গোল তলার মাঝখান", fields: [], frame: 1 }, { title: "পুরো তলা, ৬৫ পাক", fields: [], frame: 2 }, { title: "তলা থেকে দেয়াল ওঠা", fields: [], frame: 3 }, { title: "কালো থেকে খাকি, সরু রেখা", fields: [], frame: 4 }, { title: "দেয়াল শেষ", fields: [], frame: 5 }, { title: "ঢাকনার নিচু কিনারা, ভেতর দিক ওপরে", fields: [], frame: 6 }, { title: "পাশের হাতল, শুধু নিচে সেলাই", fields: [], frame: 7 }, { title: "ঢাকনায় লুপ", fields: [], frame: 8 }, { title: "ঢাকনা তুলে দেখা শেষ ঝুড়ি", fields: [], frame: 9 }],
};
export const hearthAdjust = adjustOf(65, ROWS);
export const hearthArt = vesselArt(hearthBase, hearthWall);
