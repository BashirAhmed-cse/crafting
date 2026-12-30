import { cm } from "@/lib/bn";
import { baseSize, heightAt } from "@/lib/geometry";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { cordLine, dash, HEX, num, text } from "./draw";
import { JUTE_UNSURE, juteThread, only } from "./jute-data";
import { ringBand, ringCm, ringPlan, ringWide, ticks, type Ring } from "./paths";
import { tallRegions, view } from "./round";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, leaningWall, rings, topSize, wallPart, wallTable } from "./spec";

/** Cradle Loop Tote: a light flared body and brown oval handles that run down the front and hold a small oval disc. */
export const LEAN = 13;
export const cradleBase = base(12, [["pale", 14]]);
export const ROWS = 54;
export const cradleWall = leaningWall(cradleBase, [["pale", ROWS]], LEAN);
export const HIGH = heightAt(cradleWall, ROWS);
export const TOP = topSize(cradleBase, cradleWall);
export const disc = base(1.6, [["brown", 9]]);
export const DISC = baseSize(disc);
export const HANDLE: Ring = { straight: 15, open: 4.4, rows: 6, cord: "brown" };
export const DOWN = 8.4;
export const ABOVE = HANDLE.straight - DOWN + HANDLE.open + 2.4;
const cord = cordTable([
  ["তলা", amounts.base(cradleBase)], ["দেয়াল", amounts.wall(cradleWall)], ["ওভাল চাকতি", amounts.base(disc)], ["দুই ওভাল হ্যান্ডেল", only({ brown: (2 * ringCm(HANDLE)) / 100 })], ["ফিনিশিং ও জোড়া", only({ pale: 0.3, brown: 0.5 })],
]);
export const cradleRegions = tallRegions(cradleBase, cradleWall, ABOVE + 1);
const R = cradleRegions, W = TOP.length / 2, g = 3.4;
const r = ringWide(HANDLE) / 2;
export const front = (o: { ring?: boolean; disc?: boolean; marks?: boolean; seams?: boolean; wrap?: boolean }, caption: string): Drawing => {
  const w = 13, h = 18, y0 = o.ring ? -ABOVE - 0.4 : -1;
  const ground = `<rect x="${-w}" y="0" width="${2 * w}" height="${h}" fill="${HEX.pale}" stroke="#12303f" stroke-width="0.12"/>` + Array.from({ length: Math.floor(h / 0.8) }, (_, i) => `<path d="M${-w} ${(i + 1) * 0.8}H${w}" stroke="#12303f" stroke-opacity="0.25" stroke-width="0.06"/>`).join("");
  const seam = o.seams ? ticks([-1, 1].flatMap((k) => [1, 3.4, 5.8].map((y) => ({ p: [k * (r - 1.2), -y] as [number, number], u: [0, 1] as [number, number] }))), 1.1, 0.2) + ticks(Array.from({ length: 7 }, (_, i) => { const a = Math.PI + (i * Math.PI) / 6; return { p: [(r - 1.2) * Math.cos(a), -DOWN + (r - 1.2) * Math.sin(a)] as [number, number], u: [-Math.sin(a), Math.cos(a)] as [number, number] }; }), 1.1, 0.2) : "";
  return drawing(caption, [-w, y0, 2 * w, h - y0], ground + (o.ring ? `<g transform="translate(0 ${DOWN})">${ringBand(HANDLE)}</g>` : "") + (o.disc ? rings(disc, 0, DOWN) : "") + seam + (o.wrap ? [-1, 1].map((k) => [0, 1, 2, 3].map((i) => cordLine(`M${k * (r + 0.15)} ${0.5 + i * 0.4}H${k * (r - 2.55)}`, "brown")).join("")).join("") : "") + (o.marks ? dash(`M0 -1V${h}M${-r} -1V${DOWN}M${r} -1V${DOWN}M${-r} ${DOWN}A${r} ${r} 0 0 0 ${r} ${DOWN}`, 0.16) + num(0, DOWN, 1, 1.5) + num(-r - 1.3, 1.6, 2, 1.5) + num(r + 1.3, 1.6, 3, 1.5) : ""),
    o.marks ? [{ t: cm(DOWN), v: [0, DOWN, w + 1.4], from: 0 }, { t: cm(2 * r), h: [-r, r, -2.2], from: 0 }] : o.ring && !o.seams ? [{ t: cm(ABOVE), v: [-ABOVE, 0, w + 1.4], from: 0 }] : []);
};
export const lid = text;
export const cradle: HandbookProduct = {
  views: [
    view("cradle", "front", "সামনে থেকে", R.front, [{ t: cm(cradleWall.bottomW), h: [-cradleWall.bottomW / 2, cradleWall.bottomW / 2, g], from: 0 }, { t: cm(TOP.length), h: [-W, W, g + 4.4], from: -HIGH }, { t: cm(HIGH), v: [0, -HIGH, W + g], from: W }, { t: cm(ABOVE), v: [-HIGH, -HIGH - ABOVE, W + g], from: 5 }]),
    view("cradle", "back", "পেছনে থেকে", R.back, []),
    view("cradle", "side", "পাশে থেকে", R.side, [{ t: cm(TOP.width), h: [-TOP.width / 2, TOP.width / 2, g], from: -HIGH }]),
    view("cradle", "top", "উপরে থেকে", R.top, [{ t: cm(TOP.length), h: [-W, W, TOP.width / 2 + g], from: 0 }]),
    view("cradle", "bottom", "নিচে থেকে", R.bottom, [{ t: `তলা ${cm(cradleWall.bottomW)}`, h: [-cradleWall.bottomW / 2, cradleWall.bottomW / 2, TOP.width / 2 + g], from: 0 }]),
  ],
  parts: [basePart(cradleBase, "তলা: ১৪ পাক"), wallPart(cradleBase, cradleWall, "দেয়াল: বাইরে হেলানো"), basePart(disc, "ওভাল চাকতি: ৯ পাক"), ringPlan(HANDLE, "একটি হ্যান্ডেল: লম্বা ওভাল"), front({ ring: true, disc: true, wrap: true }, "সামনের দেয়ালে হ্যান্ডেল ও চাকতি")],
  rowTables: [baseTable(cradleBase), wallTable(cradleWall), baseTable(disc, "চাকতির প্রতি পাক")],
  cordTable: cord, threadM: juteThread(cord), quality: commonChecks(1, true),
  unsure: [
    JUTE_UNSURE.first,
    "ছবিতে সামনের হ্যান্ডেল নেমে চাকতির নিচ দিয়ে ঘুরে গেছে। কয়টি দড়ি, ঠিক গোনা যায় না। ছবির চওড়া মিলাতে আমরা ৬টি ৪ মিমি দড়ি ধরেছি।",
    "ব্যাগের পেছন ও ভেতর ছবিতে নেই। পেছনে একই ওভাল হ্যান্ডেল, চাকতি ছাড়া, আমাদের প্রস্তাব।",
    "মুখের কিনারায় হ্যান্ডেলের ওপর ছোট প্যাঁচ দেখা যায়। সেটি শুধু সাজ নাকি জোড়া, বোঝা যায় না। আমরা দুটিই করছি।",
    "কতটা ওজন নিতে পারবে, পরীক্ষা হয়নি।",
    JUTE_UNSURE.ten, JUTE_UNSURE.machine, JUTE_UNSURE.bend, JUTE_UNSURE.sums,
  ],
  steps: ["তলার প্রথম দুই সারি", "ওভাল তলা", "দেয়াল উঠছে", "দেয়াল শেষ", "ওভাল হ্যান্ডেল", "সামনে হ্যান্ডেল ও চাকতি", "শেষ করা ব্যাগ"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const cradleAdjust = adjustOf(14, ROWS);
