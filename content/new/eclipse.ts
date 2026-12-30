import { cm } from "@/lib/bn";
import { heightAt } from "@/lib/geometry";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { cordLine, dash, HEX, num, text } from "./draw";
import { JUTE_UNSURE, juteThread, only } from "./jute-data";
import { ringBand, ringCm, ringPlan, ringWide, ticks, type Ring } from "./paths";
import { tallRegions, view } from "./round";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, leaningWall, rings, topSize, wallPart, wallTable } from "./spec";

/** Eclipse Two-Tone Tote: oval base, wide leaning wall in brown and ivory, a big and a small ivory disc on the front, long ivory handles. */
export const LEAN = 16;
export const eclipseBase = base(14, [["brown", 14]]);
export const COLOUR = 48;
export const ROWS = 70;
export const eclipseWall = leaningWall(eclipseBase, [["brown", COLOUR], ["cream", ROWS]], LEAN);
export const HIGH = heightAt(eclipseWall, ROWS);
export const TOP = topSize(eclipseBase, eclipseWall);
export const big = base(0, [["cream", 13]]);
export const small = base(0, [["cream", 11]]);
export const HANDLE: Ring = { straight: 38, open: 5.2, rows: 3, cord: "cream" };
/** Middle of the big disc below the rim, measured along the wall. */
export const DOWN = 7.6;
export const BELOW = DOWN + 6.4 + 4.4;
const cord = cordTable([
  ["তলা", amounts.base(eclipseBase)], ["দেয়াল", amounts.wall(eclipseWall)], ["বড় গোল চাকতি", amounts.base(big)], ["ছোট গোল চাকতি", amounts.base(small)],
  ["দুই লম্বা হ্যান্ডেল", only({ cream: (2 * ringCm(HANDLE)) / 100 })], ["ফিনিশিং ও জোড়া", only({ brown: 0.3, cream: 0.6 })],
]);
export const ABOVE = HANDLE.straight + HANDLE.open + 1.2 - DOWN;
export const eclipseRegions = tallRegions(eclipseBase, eclipseWall, ABOVE + 1);
const R = eclipseRegions, W = TOP.length / 2, g = 4;
/** Front wall laid flat, seen from outside, y down from the rim. */
export const front = (o: { ring?: boolean; big?: boolean; small?: boolean; marks?: boolean; seams?: boolean }, caption: string): Drawing => {
  const w = 16, h = 24, line = (ROWS - COLOUR) * 0.4;
  const ground = `<rect x="${-w}" y="0" width="${2 * w}" height="${line}" fill="${HEX.cream}" stroke="#12303f" stroke-width="0.12"/><rect x="${-w}" y="${line}" width="${2 * w}" height="${h - line}" fill="${HEX.brown}" stroke="#12303f" stroke-width="0.12"/>` + Array.from({ length: Math.floor(h / 0.8) }, (_, i) => `<path d="M${-w} ${(i + 1) * 0.8}H${w}" stroke="#12303f" stroke-opacity="0.25" stroke-width="0.06"/>`).join("");
  const loop = o.ring ? `<g transform="translate(0 ${DOWN})">${ringBand({ ...HANDLE, straight: DOWN + 6 })}</g>` : "";
  const r = ringWide(HANDLE) / 2;
  const seams = o.seams ? ticks([-1, 1].flatMap((k) => [1.4, 3.4, 5.4].map((y) => ({ p: [k * (r - 0.6), -y] as [number, number], u: [0, 1] as [number, number] }))), 0.8, 0.22) + ticks(Array.from({ length: 7 }, (_, i) => { const a = Math.PI + (i * Math.PI) / 6; return { p: [(r - 0.6) * Math.cos(a), -DOWN + (r - 0.6) * Math.sin(a)] as [number, number], u: [-Math.sin(a), Math.cos(a)] as [number, number] }; }), 0.8, 0.22) : "";
  return drawing(caption, [-w, o.ring ? -7 : -1, 2 * w, o.ring ? h + 7 : h + 1], ground + loop + (o.big ? rings(big, 0, DOWN) : "") + (o.small ? rings(small, 0, BELOW) : "") + seams + (o.marks ? dash(`M0 -1V${h}M${-r} -1V${DOWN}M${r} -1V${DOWN}`, 0.16) + `<circle cx="0" cy="${DOWN}" r="${r}" fill="none" stroke="#12303f" stroke-width="0.16" stroke-dasharray="0.6 0.4"/><circle cx="0" cy="${BELOW}" r="4.4" fill="none" stroke="#12303f" stroke-width="0.16" stroke-dasharray="0.6 0.4"/>` + num(0, DOWN, 1, 1.8) + num(0, BELOW, 2, 1.8) : ""),
    o.marks ? [{ t: cm(DOWN), v: [0, DOWN, w + 1.6], from: 0 }, { t: cm(BELOW), v: [0, BELOW, w + 5], from: 0 }, { t: cm(2 * r), h: [-r, r, -2.6], from: 0 }] : []);
};
export const backWall: Drawing = drawing("পেছনের দেয়াল: একই ওভাল, চাকতি ছাড়া", [-16, -7, 32, 25], `<rect x="-16" y="0" width="32" height="8.8" fill="${HEX.cream}" stroke="#12303f" stroke-width="0.12"/><rect x="-16" y="8.8" width="32" height="9.2" fill="${HEX.brown}" stroke="#12303f" stroke-width="0.12"/><g transform="translate(0 ${DOWN})">${ringBand({ ...HANDLE, straight: DOWN + 6 })}</g>` + text(0, 4.4, "মাঝখান খালি", 1.6), []);
export const handLoop = cordLine;
export const eclipse: HandbookProduct = {
  views: [
    view("eclipse", "front", "সামনে থেকে", R.front, [{ t: cm(eclipseWall.bottomW), h: [-eclipseWall.bottomW / 2, eclipseWall.bottomW / 2, g], from: 0 }, { t: cm(TOP.length), h: [-W, W, g + 5.4], from: -HIGH }, { t: cm(HIGH), v: [0, -HIGH, W + g], from: W }, { t: `মুখ থেকে ${cm(ABOVE)}`, v: [-HIGH, -HIGH - ABOVE, W + g], from: 5 }]),
    view("eclipse", "back", "পেছনে থেকে", R.back, []),
    view("eclipse", "side", "পাশে থেকে", R.side, [{ t: cm(TOP.width), h: [-TOP.width / 2, TOP.width / 2, g], from: -HIGH }]),
    view("eclipse", "top", "উপরে থেকে", R.top, [{ t: cm(TOP.length), h: [-W, W, TOP.width / 2 + g], from: 0 }]),
    view("eclipse", "bottom", "নিচে থেকে", R.bottom, [{ t: `তলা ${cm(eclipseWall.bottomW)}`, h: [-eclipseWall.bottomW / 2, eclipseWall.bottomW / 2, TOP.width / 2 + g], from: 0 }]),
  ],
  parts: [basePart(eclipseBase, "তলা: ১৪ পাক"), wallPart(eclipseBase, eclipseWall, "দেয়াল: নিচে বাদামি, ওপরে আইভরি"), basePart(big, "বড় চাকতি: ১৩ পাক"), basePart(small, "ছোট চাকতি: ১১ পাক"), ringPlan(HANDLE, "একটি হ্যান্ডেল: লম্বা ওভাল"), front({ ring: true, big: true, small: true }, "সামনের দেয়ালে চাকতি ও হ্যান্ডেল")],
  rowTables: [baseTable(eclipseBase), wallTable(eclipseWall), baseTable(big, "বড় চাকতির প্রতি পাক"), baseTable(small, "ছোট চাকতির প্রতি পাক")],
  cordTable: cord, threadM: juteThread(cord), quality: commonChecks(1, true),
  unsure: [
    JUTE_UNSURE.first,
    "ছবিতে সামনের হ্যান্ডেলের দুই পা বড় চাকতির কিনারা ধরে নামে। দড়ি চাকতির নিচ দিয়ে ঘুরেছে কি না, পুরো বোঝা যায় না। চাকতির নিচ দিয়ে ঘোরানো আমাদের প্রস্তাব।",
    "ব্যাগের পেছন ও ভেতর ছবিতে নেই। পেছনে একই ওভাল হ্যান্ডেল, চাকতি ছাড়া, আমাদের প্রস্তাব।",
    "ছবিতে মুখ খুব চওড়া ও চাপা। আমাদের মাপ চারপাশ সমান হেলানো ধরে। মুখ সামনে-পেছনে চাপলে ছবির মতো আরও চওড়া দেখাবে।",
    "হ্যান্ডেলের মাথা ছবির বাইরে, তাই কতটা লম্বা, জানা নেই।",
    "কতটা ওজন নিতে পারবে, পরীক্ষা হয়নি।",
    JUTE_UNSURE.ten, JUTE_UNSURE.machine, JUTE_UNSURE.bend, JUTE_UNSURE.sums,
  ],
  steps: ["তলার প্রথম দুই সারি", "ওভাল তলা", "বাদামি দেয়াল", "আইভরি দেয়াল", "চাকতি", "ওভাল হ্যান্ডেল", "সামনে চাকতি ও হ্যান্ডেল", "শেষ করা ব্যাগ"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const eclipseAdjust = adjustOf(14, ROWS);
