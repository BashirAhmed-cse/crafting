import { bn, cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { cordLine, HEX, line, move, num, pointer, text, type Pt } from "./draw";
import { arc, flip, lenOf, near, stripPlanOf } from "./free";
import { JUTE_UNSURE, juteThread, only } from "./jute-data";
import { PAPER, roundRect, ticks } from "./paths";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, rings, type Region } from "./spec";

/** Keepsake Lidded Box: a rectangular box of rows with sharp corners, a flat lid whose oval middle is filled out to a rectangle, and a loop. */
export const BOX = { long: 26, wide: 18, rows: 24, corner: 0.6 };
export const FLOOR = { long: 26, rows: 45 };
export const HIGH = 0.4 + 0.4 * BOX.rows;
export const boxRow: Pt[] = roundRect(BOX.long / 2 - 0.2, BOX.wide / 2 - 0.2, BOX.corner);
export const rowCm = lenOf(boxRow);
export const lidOval = base(8, [["pale", 23]]);
const LA = 13.2, LB = 9.2;
/** Corner arcs that fill the oval out to a rectangle, inside to outside, for the top right corner. */
export const FILL = 8;
export const cornerArc = (k: number): Pt[] => { const r = LB + 0.4 * k - 0.2, q = (LB - 0.2) / r; return arc([4, 0], r, (Math.asin(q) * 180) / Math.PI, (Math.acos(q) * 180) / Math.PI); };
/** One corner as one cord going there and back. */
export const cornerPath = (n = FILL): Pt[] => Array.from({ length: n }, (_, i) => { const p = cornerArc(i + 1); return i % 2 ? p.reverse() : p; }).flat();
export const cornerCm = lenOf(cornerPath());
export const LID = { long: 2 * LA + 0.8, wide: 2 * LB + 0.8 };
export const border: Pt[] = roundRect(LA + 0.2, LB + 0.2, 0.4);
export const LIP = { long: 24.6, wide: 16.6, rows: 3 };
export const lip: Pt[] = roundRect(LIP.long / 2 - 0.2, LIP.wide / 2 - 0.2, 0.6);
export const LOOP = { len: 17, high: 5.5, wraps: 5 };
const cord = cordTable([
  ["নিচের তলা", only({ pale: (FLOOR.long * FLOOR.rows) / 100 })], ["চার পাশের দেয়াল", only({ pale: (rowCm * BOX.rows) / 100 })], ["ঢাকনার মাঝের ওভাল", amounts.base(lidOval)],
  ["ঢাকনার চার কোণা ও কিনারা", only({ pale: (4 * cornerCm + lenOf(border)) / 100 })], ["ঢাকনার নিচের রিং", only({ pale: (LIP.rows * lenOf(lip)) / 100 })], ["ওপরের লুপ", only({ pale: (2 * LOOP.len + LOOP.wraps * 4 + 8) / 100 })], ["ফিনিশিং ও জোড়া", only({ pale: 0.8 })],
]);
export const G: Region = [-LID.long / 2 - 0.5, -LID.wide / 2 - 0.5, LID.long + 1, LID.wide + 1];
export const keepsakeRegions = { top: G, front: [-LID.long / 2 - 0.5, -HIGH - 7.2, LID.long + 1, HIGH + 7.6] as Region, side: [-LID.wide / 2 - 0.5, -HIGH - 7.2, LID.wide + 1, HIGH + 7.6] as Region };
export const lidWhole = (caption: string, s: string, dims: Parameters<typeof drawing>[3] = []): Drawing => drawing(caption, G, s, dims);
const four = (p: Pt[]) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => p.map(([x, y]) => [a * x, b * y] as Pt));
export const lid = (o: { corners?: number; fill?: number; border?: boolean }) => rings(lidOval) + four(cornerPath(o.fill ?? FILL)).slice(0, o.corners ?? 0).map((p) => cordLine(line(flip(p)), "pale")).join("") + (o.border ? cordLine(line(flip(border)) + "Z", "pale") : "");
export const lidDims: Parameters<typeof drawing>[3] = [{ t: cm(LID.long), h: [-LID.long / 2, LID.long / 2, LID.wide / 2 + 2.4], from: 0 }, { t: cm(LID.wide), v: [-LID.wide / 2, LID.wide / 2, LID.long / 2 + 2], from: 0 }];
export const lidPaper: Drawing = lidWhole("কাগজের নকশা: চারকোনা সীমা, ভেতরে ওভাল ছোঁয়", PAPER(roundRect(LA, LB, 0.05), 0.12) + rings(lidOval) + num(LA - 1.6, -LB + 1.6, 1, 1.5) + num(-LA + 1.6, -LB + 1.6, 2, 1.5) + num(-LA + 1.6, LB - 1.6, 3, 1.5) + num(LA - 1.6, LB - 1.6, 4, 1.5), [{ t: cm(2 * LA), h: [-LA, LA, LB + 2.4], from: 0 }, { t: cm(2 * LB), v: [-LB, LB, LA + 2.4], from: 0 }]);
export const cornerNear = (n: number, seams = false): Drawing => near("একটি কোণা: ছোট ছোট বাঁকা সারি, প্রতিটি একটু ছোট", [5, -LB - 0.8, 9, 7.4], rings(lidOval) + cordLine(line(flip(cornerPath(n))), "pale") + (seams ? cordLine(line(flip(border)) + "Z", "pale") : ""), move("M8.4 -8.9Q11.6 -7.6 13.2 -4.6", 0.1));
export const former: Drawing = drawing("শক্ত কার্টনের বাক্স: দেয়াল এর গায়ে উঠবে", [-14, -9, 28, 18], `<path d="M-12.6 -4H8.6L12.6 -7.4H-8.6Z" fill="#efe7d6" stroke="#12303f" stroke-width="0.14"/><path d="M-12.6 -4H8.6V6.4H-12.6Z" fill="#e6dcc6" stroke="#12303f" stroke-width="0.14"/><path d="M8.6 -4L12.6 -7.4V3L8.6 6.4Z" fill="#d8ccb2" stroke="#12303f" stroke-width="0.14"/>`, [{ t: cm(25), h: [-12.6, 8.6, 8], from: 6.4 }, { t: cm(17), h: [8.6, 12.6, -8.6], from: -7 }, { t: cm(12), v: [-4, 6.4, -14.6], from: -12.6 }]);
/** The box seen from above, corner close-up. */
export const boxCorner: Drawing = near("কোণা: সুচ নিচে, ফুট তুলে, এক-চতুর্থাংশ ঘোরান", [7, -10, 8, 6], cordLine(line(flip(boxRow)) + "Z", "pale") + ticks([{ p: [12.3, 8.6], u: [0.7, -0.7] }], 0.6, 0.14), text(9.6, -6.6, "ভেতরে কার্টন", 0.55) + pointer("M10.4 -7L11.6 -7.6"));
export const boxTop: Drawing = drawing("ওপর থেকে: এক সারি", [-14, -10, 28, 20], cordLine(line(flip(boxRow)) + "Z", "pale", 1, 0.5) + num(0, -7.2, 1, 1.5) + num(11.2, 0, 2, 1.5) + num(0, 7.2, 3, 1.5) + num(-11.2, 0, 4, 1.5) + text(0, 0.5, "শুরু ও শেষ: পেছনের মাঝখান", 1.1), [{ t: cm(BOX.long), h: [-13, 13, 11.6], from: 0 }, { t: cm(BOX.wide), v: [-9, 9, 15.4], from: 0 }]);
const stack = (rows: number, L: number) => { let s = ""; for (let i = 0; i < rows; i++) s += `<rect x="${-L / 2}" y="${-0.4 - 0.4 * (i + 1)}" width="${L}" height="0.4" rx="0.2" fill="${HEX.pale}" stroke="#12303f" stroke-width="0.06"/>`; return s; };
export const boxSide = (rows: number, caption: string): Drawing => drawing(caption, [-14, -HIGH - 1, 28, HIGH + 1.6], `<rect x="-13" y="-0.4" width="26" height="0.4" fill="${HEX.jute}" stroke="#12303f" stroke-width="0.06"/>` + stack(rows, BOX.long), [{ t: cm(BOX.long), h: [-13, 13, 2.4], from: 0 }, { t: cm(0.4 + 0.4 * rows), v: [-0.4 - 0.4 * rows, 0, 15], from: 13 }]);
export const floorPlan = stripPlanOf(FLOOR.long, FLOOR.rows, "pale", "নিচের তলা: ৪৫টি সোজা সারি");
export const lidUnder: Drawing = lidWhole("ঢাকনার নিচের পিঠ: রিং কিনারা থেকে সমান ভেতরে", lid({ corners: 4, border: true }) + cordLine(line(flip(lip)) + "Z", "brown", 1, 0.5) + ticks([[0, 8.1], [12.1, 0], [0, -8.1], [-12.1, 0], [7, 8.1], [-7, 8.1], [7, -8.1], [-7, -8.1]].map(([x, y]) => ({ p: [x, y] as Pt, u: (Math.abs(x) > 12 ? [0, 1] : [1, 0]) as Pt })), 0.7, 0.18), [{ t: `রিং ${cm(LIP.long)}`, h: [-LIP.long / 2, LIP.long / 2, LID.wide / 2 + 2.4], from: 0 }, { t: cm(LIP.wide), v: [-LIP.wide / 2, LIP.wide / 2, LID.long / 2 + 2], from: 0 }]);
export const fit: Drawing = drawing("কাটা দৃশ্য: রিং বাক্সের ভেতরে নামে, ঢাকনা কিনারায় বসে", [-15, -8, 30, 11], Array.from({ length: 34 }, (_, i) => `<circle cx="${-13.2 + 0.8 * i}" cy="-5.6" r="0.38" fill="${HEX.pale}" stroke="#12303f" stroke-width="0.08"/>`).join("") + [-1, 1].flatMap((k) => [0, 1, 2].map((i) => `<circle cx="${k * 12.1}" cy="${-4.8 + 0.7 * i}" r="0.35" fill="${HEX.brown}" stroke="#12303f" stroke-width="0.08"/>`)).join("") + [-1, 1].flatMap((k) => [0, 1, 2, 3, 4, 5, 6].map((i) => `<circle cx="${k * 12.95}" cy="${-4 + 0.8 * i}" r="0.38" fill="${HEX.pale}" stroke="#12303f" stroke-width="0.08"/>`)).join("") + text(0, -3, "রিং", 1.2) + pointer("M1.6 -3.4L11.4 -4"), []);
export const loopPlan = (wrapped: boolean): Drawing => drawing(wrapped ? "লুপের গোড়ায় পাঁচ পাক, নিচে দুই মাথা দুই দিকে" : "দড়ির লুপ, দুই মাথা ছিদ্র দিয়ে নিচে", [-6, -7.4, 12, 10], [-0.2, 0.2].map((d) => cordLine(`M${-3 - d} 1.4Q${-0.6 - d} 1.2 ${-0.45 + d} -0.6C${-3.2 + d} -4 ${-2 + d} -6.4 0 ${-6.4 + d}C${2 - d} -6.4 ${3.2 - d} -4 ${0.45 - d} -0.6Q${0.6 + d} 1.2 ${3 + d} 1.4`, "pale")).join("") + `<g>${Array.from({ length: 13 }, (_, i) => (Math.abs(i - 6) < 1 ? "" : `<circle cx="${-5.2 + (i * 10.4) / 12}" cy="0.4" r="0.36" fill="${HEX.jute}" stroke="#12303f" stroke-width="0.08"/>`)).join("")}</g>` + (wrapped ? [0, 1, 2, 3, 4].map((i) => cordLine(`M-0.95 ${-0.5 - i * 0.38}L0.95 ${-0.62 - i * 0.38}`, "pale")).join("") : ""), [{ t: cm(LOOP.high), v: [-6.6, 0, 4.6], from: 0.6 }]);
export const keepsake: HandbookProduct = {
  views: [
    drawing("সামনে থেকে", keepsakeRegions.front, `<image href="/new/keepsake-front.webp" x="${keepsakeRegions.front[0]}" y="${keepsakeRegions.front[1]}" width="${keepsakeRegions.front[2]}" height="${keepsakeRegions.front[3]}" preserveAspectRatio="none"/>`, [{ t: cm(BOX.long), h: [-13, 13, 2.6], from: 0 }, { t: `বাক্স ${cm(HIGH)}`, v: [-HIGH, 0, LID.long / 2 + 2.4], from: 13 }]),
    drawing("পাশে থেকে", keepsakeRegions.side, `<image href="/new/keepsake-side.webp" x="${keepsakeRegions.side[0]}" y="${keepsakeRegions.side[1]}" width="${keepsakeRegions.side[2]}" height="${keepsakeRegions.side[3]}" preserveAspectRatio="none"/>`, [{ t: cm(BOX.wide), h: [-9, 9, 2.6], from: 0 }]),
    drawing("উপরে থেকে", G, `<image href="/new/keepsake-top.webp" x="${G[0]}" y="${G[1]}" width="${G[2]}" height="${G[3]}" preserveAspectRatio="none"/>`, lidDims),
  ],
  parts: [basePart(lidOval, "ঢাকনার মাঝের ওভাল: ২৩ পাক"), floorPlan, boxSide(BOX.rows, "চার পাশের দেয়াল: ২৪ সারি"), lidWhole("পুরো ঢাকনা", lid({ corners: 4, border: true }), lidDims), lidUnder, loopPlan(true), fit],
  rowTables: [baseTable(lidOval, "ঢাকনার ওভালের প্রতি পাক")],
  cordTable: cord, threadM: juteThread(cord), quality: commonChecks(0.6, true),
  unsure: [
    JUTE_UNSURE.first,
    "ছবিতে বাক্সের ভেতর, তলা ও ঢাকনার নিচ দেখা যায় না। সোজা সারির তলা ও ঢাকনার নিচের রিং আমাদের প্রস্তাব।",
    "বাক্সের দেয়াল খুব সোজা। ভেতরে শক্ত কাগজ বা অন্য কিছু আছে কি না, জানা নেই। আমরা শুধু দড়ি ধরেছি, তাই দেয়াল একটু নরম হতে পারে।",
    "ছবির দড়ি মোটা, দেয়ালে প্রায় ১১ থেকে ১২ সারি গোনা যায়। ৪ মিমি দড়িতে একই অনুপাত রাখতে ২৪ সারি ধরা হয়েছে।",
    "লুপ ঢাকনায় কীভাবে আটকানো, ছবিতে দেখা যায় না।",
    JUTE_UNSURE.ten, JUTE_UNSURE.machine, JUTE_UNSURE.bend, JUTE_UNSURE.sums,
  ],
  steps: ["নিচের তলা", "দেয়ালের প্রথম সারি", "চার পাশের দেয়াল", "ঢাকনার ওভাল ও কোণা", "ঢাকনার নিচের রিং", "শেষ করা বাক্স"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const keepsakeAdjust = adjustOf(23, null);
export const WALL_ROWS = bn(BOX.rows);
