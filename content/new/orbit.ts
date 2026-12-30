import { bn, cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { cordLine, dash, HEX, line, num, text, type Pt } from "./draw";
import { arc, flip, lenOf, near, polar, straight } from "./free";
import { JUTE_UNSURE, juteThread, only } from "./jute-data";
import { every, LINE, ticks } from "./paths";
import { stripPlanOf } from "./free";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, rings, type Region } from "./spec";

/** Orbit Round Shoulder Bag: two equal panels (a coil with arcs around it that turn back in steps), a side strip and double-cord straps. */
export const COIL = base(0, [["jute", 21]]);
export const RC = 8.4;
export const ARCS = 24;
export const RAD = RC + 0.4 * ARCS;
const A0 = 10, LOW = 6.8, TOP = 13.7;
const rowR = (j: number) => RC + 0.4 * j - 0.2;
/** Height where a row ends. Rows that share a turn end at the same height. */
const endY = (j: number, side: "l" | "r") => { const pair = side === "r" ? Math.ceil(j / 2) : Math.floor(j / 2); return LOW + ((TOP - LOW) * pair) / (ARCS / 2); };
const endOf = (j: number, side: "l" | "r"): Pt => { const r = rowR(j), a = polar(r, A0), t = (endY(j, side) - a[1]) / Math.cos((A0 * Math.PI) / 180), x = a[0] - t * Math.sin((A0 * Math.PI) / 180); return [side === "r" ? x : -x, endY(j, side)]; };
/** Row j from the top left, down round the bottom, to the top right. */
export const row = (j: number): Pt[] => { const r = rowR(j); return [...straight(endOf(j, "l"), polar(r, 180 - A0)), ...arc([0, 0], r, 180 - A0, 360 + A0).slice(1), ...straight(polar(r, A0), endOf(j, "r")).slice(1)]; };
/** The turn at the top from row j to row j + 1. */
const turn = (j: number): Pt[] => { const side = j % 2 ? "r" : "l", a = endOf(j, side), b = endOf(j + 1, side), c: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], r = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2; return arc(c, r, side === "r" ? 180 : 0, side === "r" ? 0 : 180); };
/** Rows 1 to `n` as one cord. */
export const arcs = (n = ARCS): Pt[] => Array.from({ length: n }, (_, i) => { const q = row(i + 1); return [...(i % 2 ? q.reverse() : q), ...(i + 1 < n ? turn(i + 1).slice(1, -1) : [])]; }).flat();
export const arcsCm = lenOf(arcs());
export const rowCm = (j: number) => lenOf(row(j));
export const EDGE_CM = rowCm(ARCS);
export const HIGH = RAD + TOP + 0.4;
export const SIDE = { len: Math.round(EDGE_CM), rows: 16 };
export const STRAP = { len: 78, sewn: 8, x: 6.7, gap: 1.2 };
const cord = cordTable([
  ["দুই মাঝের গোল", only({ jute: 2 * amounts.base(COIL).jute })],
  ["দুই পাশের বাঁকা সারি", only({ jute: (2 * arcsCm) / 100 })],
  ["পাশের ফিতা", only({ jute: (SIDE.len * SIDE.rows + 6) / 100 })],
  ["চারটি জোড়া দড়ির স্ট্র্যাপ", only({ jute: (4 * 2 * STRAP.len + 8) / 100 })],
  ["ফিনিশিং ও জোড়া", only({ jute: 1.2 })],
]);
export const G: Region = [-RAD - 0.6, -TOP - 1.4, 2 * RAD + 1.2, HIGH + 2];
export const orbitRegion = G;
export const orbitRegions = { front: [-RAD - 1, -HIGH - 29, 2 * RAD + 2, HIGH + 29.6] as Region, side: [-5, -HIGH - 29, 10, HIGH + 29.6] as Region };
export const whole = (caption: string, s: string, dims: Parameters<typeof drawing>[3] = []): Drawing => drawing(caption, G, s, dims);
export const panel = (n = ARCS, extra = "") => (n ? cordLine(line(flip(arcs(n))), "jute") : "") + rings(COIL) + extra;
export const outline: Pt[] = [...row(ARCS)];
export const paper: Drawing = whole("কাগজের নকশা: ভেতরের গোল, বাইরের সীমা ও মাথার দাগ", LINE(arc([0, 0], RC, 0, 360), 0.16) + LINE(outline, 0.16) + LINE(row(1), 0.1, 'stroke-dasharray="0.5 0.3"') + LINE([endOf(1, "r"), endOf(ARCS, "r")], 0.14) + LINE([endOf(1, "l"), endOf(ARCS, "l")], 0.14) + dash(`M0 ${-TOP}V${RAD}M${-RAD} 0H${RAD}`, 0.1) + num(0, 5, 1, 2) + num(-RAD + 3, 4, 2, 2) + num(-12, -11.6, 3, 1.6) + num(12, -11.6, 3, 1.6), [
  { t: cm(2 * RC), h: [-RC, RC, 0] }, { t: cm(2 * RAD), h: [-RAD, RAD, RAD + 2.6], from: 0 }, { t: `মাথা ${cm(TOP)} ওপরে`, v: [-TOP, 0, RAD + 2], from: 15 }, { t: `${cm(LOW + 0.6)}`, v: [-LOW - 0.6, 0, -RAD - 3.4], from: -8 },
]);
export const upTo = (n: number, caption: string) => whole(caption, panel(n), [{ t: cm(2 * (RC + 0.4 * n)), h: [-RC - 0.4 * n, RC + 0.4 * n, RAD + 2.6], from: 0 }]);
const Z: Region = [3, -TOP - 1.6, 16, 13];
export const turns: Drawing = near("ডান মাথা: প্রতি দুই সারিতে একটি গোল মাথা, ধাপে ধাপে উঁচু", Z, panel());
export const panelPart: Drawing = whole("একটি পাশ: মাঝের গোল ও ২৪টি বাঁকা সারি", panel(), [{ t: cm(2 * RAD), h: [-RAD, RAD, RAD + 2.6], from: 0 }, { t: cm(HIGH), v: [-TOP - 0.4, RAD, RAD + 2], from: 0 }]);
export const strapPlaces: Drawing = whole("ভেতরের পিঠ: চার দাগে স্ট্র্যাপের মাথা", panel() + [-1, 1].flatMap((k) => [0, 1].map((i) => { const x = k * (STRAP.x - i * STRAP.gap); return cordLine(`M${x - 0.2} -13.6V1M${x + 0.2} -13.6V1`, "brown") + ticks([-1, 1.4, 3.8, 6].map((y) => ({ p: [x, y] as Pt, u: [0, 1] as Pt })), 0.6, 0.2); })).join("") + num(-9.6, 3, 1, 1.6) + num(9.6, 3, 2, 1.6), [{ t: `সেলাই ${cm(STRAP.sewn)}`, v: [-7, 1, 0], from: 5 }]);
export const seamPlan: Drawing = whole("পাশের ফিতা বাইরের কিনারা ধরে জোড়া", panel() + ticks(every(outline, 4), 0.7, 0.28) + num(0, RAD - 3, 1, 1.8) + num(-RAD + 3, -4, 2, 1.8) + num(RAD - 3, -4, 3, 1.8));
export const sidePlan = stripPlanOf(SIDE.len, SIDE.rows, "jute", "পাশের ফিতা (চওড়া দিক বড় করে আঁকা)");
export const strapPlan = stripPlanOf(STRAP.len, 2, "jute", "একটি স্ট্র্যাপ: দুই দড়ি পাশাপাশি (বড় করে আঁকা)");
export const exploded: Drawing = drawing("ওপর থেকে: সামনে, পাশের ফিতা, পেছনে", [-RAD - 1, -6, 2 * RAD + 2, 12], `<rect x="${-RAD}" y="3.4" width="${2 * RAD}" height="0.9" rx="0.4" fill="${HEX.jute}" stroke="#12303f" stroke-width="0.12"/><rect x="${-RAD}" y="-4.3" width="${2 * RAD}" height="0.9" rx="0.4" fill="${HEX.jute}" stroke="#12303f" stroke-width="0.12"/>` + [-1, 1].map((k) => `<rect x="${k * (RAD - 0.4) - 0.4}" y="-3.2" width="0.8" height="6.4" rx="0.3" fill="${HEX.brown}" stroke="#12303f" stroke-width="0.12"/>`).join("") + text(0, 2.6, "সামনে", 1.5) + text(0, -1.8, "পেছনে", 1.5), [{ t: cm(SIDE.rows * 0.4), v: [-3.2, 3.2, RAD + 2.4], from: RAD }]);
export const orbit: HandbookProduct = {
  views: [
    drawing("সামনে থেকে", orbitRegions.front, `<image href="/new/orbit-front.webp" x="${orbitRegions.front[0]}" y="${orbitRegions.front[1]}" width="${orbitRegions.front[2]}" height="${orbitRegions.front[3]}" preserveAspectRatio="none"/>`, [{ t: cm(2 * RAD), h: [-RAD, RAD, 3], from: -RAD }, { t: cm(HIGH), v: [0, -HIGH, RAD + 3], from: 14 }]),
    drawing("পাশে থেকে", orbitRegions.side, `<image href="/new/orbit-side.webp" x="${orbitRegions.side[0]}" y="${orbitRegions.side[1]}" width="${orbitRegions.side[2]}" height="${orbitRegions.side[3]}" preserveAspectRatio="none"/>`, [{ t: cm(SIDE.rows * 0.4 + 0.8), h: [-3.6, 3.6, 3], from: 0 }]),
    whole("একটি পাশ, সমতল (আঁকা)", panel(), [{ t: cm(2 * RAD), h: [-RAD, RAD, RAD + 2.6], from: 0 }]),
  ],
  parts: [basePart(COIL, "মাঝের গোল: ২১ পাক"), panelPart, sidePlan, strapPlan, exploded],
  rowTables: [baseTable(COIL, "মাঝের গোলের প্রতি পাক")],
  cordTable: cord, threadM: juteThread(cord), quality: commonChecks(1, false).map((q) => (q.title === "টেবিলে সমতল" ? { title: "দুই পাশ সমতল", detail: "ঢেউ বা বাটির মতো নয়" } : q)),
  unsure: [
    JUTE_UNSURE.first,
    "ছবিতে শুধু সামনের পাশ ও পাশের একটু গভীরতা দেখা যায়। পেছন, ভেতর ও পাশের ফিতা কেমন, জানা নেই। পেছন সামনের মতো আর পাশে সোজা সারির ফিতা, দুটিই আমাদের প্রস্তাব।",
    "ছবির দড়ি মোটা ও মিশ্র রঙের। মাঝের গোলে প্রায় ১২ পাক, পাশে প্রায় ১২ সারি গোনা যায়। ৪ মিমি দড়িতে একই অনুপাত রাখতে ২১ পাক ও ২৪ সারি ধরা হয়েছে, তাই ওপরের ধাপও বেশি।",
    "স্ট্র্যাপ কোথায় ও কীভাবে আটকানো, ছবিতে ঢাকা। ভেতরের পিঠে হাতের সেলাই আমাদের প্রস্তাব।",
    "মুখ বন্ধ করার চেইন, বোতাম বা আস্তরণ ছবিতে দেখা যায় না, তাই গাইডে নেই।",
    "কতটা ওজন নিতে পারবে, পরীক্ষা হয়নি।",
    JUTE_UNSURE.ten, JUTE_UNSURE.machine, JUTE_UNSURE.bend, JUTE_UNSURE.sums,
  ],
  steps: ["মাঝের গোল", "প্রথম বাঁকা সারিগুলো", "শেষ করা এক পাশ", "পাশের ফিতা জোড়া", "স্ট্র্যাপসহ শেষ করা ব্যাগ"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const orbitAdjust = adjustOf(21, null);
export const ARC_ROWS = bn(ARCS);
