import { cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { matViews, only, times, UNSURE } from "./cot";
import { num } from "./draw";
import { part, pattern, ringsAt, sewn, sheetOf, spots, touching } from "./rug";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, rings, threadOf } from "./spec";

/** Reverie Disc Ring Rug: a long solid oval, a ring of small discs around it, and a solid border. */
export const STRAIGHT = 58, N = 28;
export const middle = base(STRAIGHT, [["caramel", 34]]);
export const disc = base(0, [["caramel", 10]]);
export const DISC = 8, RI = 13.6, RO = RI + DISC, BORDER = 21, RAD = RO + 0.4 * BORDER;
export const border = base(STRAIGHT, [["caramel", BORDER]], RO);
export const LONG = STRAIGHT + 2 * RAD, WIDE = 2 * RAD;
export const places = spots(STRAIGHT, RI + DISC / 2, N);
export const marks = touching(places, DISC / 2);
const cord = cordTable([["মাঝের ওভাল", amounts.base(middle)], ["ছোট চাকতি, ২৮টি", times(amounts.base(disc), N)], ["বাইরের কিনারা", amounts.base(border)], ["ফিনিশিং ও জোড়া", only({ caramel: 2 })]]);
const { whole, zoom } = sheetOf(LONG, WIDE);
export const plan = (o: { mid?: boolean; discs?: boolean; border?: number }) => (o.border ? rings(part(border, o.border)) : "") + (o.mid ? rings(middle) : "") + (o.discs ? ringsAt(disc, places) : "");
export const paper: Drawing = whole("কাগজের নকশা: তিনটি ওভাল দাগ, ২৮টি চাকতির মাঝখান", pattern(STRAIGHT, [RI, RO, RAD]) + places.map(({ p }, i) => num(p[0], -p[1], i + 1, 2.5)).join(""), [{ t: `মাঝের ওভাল ${cm(STRAIGHT + 2 * RI)}`, h: [-STRAIGHT / 2 - RI, STRAIGHT / 2 + RI, RAD + 5], from: 0 }, { t: `পুরো ${cm(LONG)}`, h: [-LONG / 2, LONG / 2, RAD + 12], from: 0 }, { t: `চাকতির জায়গা ${cm(DISC)}`, v: [-RO, -RI, LONG / 2 + 3], from: 0 }]);
export const laid: Drawing = whole("২৮টি চাকতি মাঝের ওভাল ঘিরে", plan({ mid: true, discs: true }));
const Z: [number, number, number, number] = [26, -31, 34, 26];
export const inner: Drawing = zoom("লাল দাগ: ওভালের সাথে একটি, পাশের চাকতির সাথে একটি জোড়া", Z, plan({ mid: true, discs: true }) + sewn(marks.inner, 0.8) + sewn(marks.side, 0.6));
export const outer: Drawing = zoom("প্রথম পাক প্রতিটি চাকতির মাথা ধরে", Z, plan({ mid: true, discs: true, border: 1 }).replace(/^/, "") + sewn(marks.outer, 0.8));
export const borderPart: Drawing = whole("বাইরের কিনারা: ২১ পাক", rings(border), [{ t: cm(LONG), h: [-LONG / 2, LONG / 2, RAD + 5], from: 0 }, { t: `চওড়া ${cm(BORDER * 0.4)}`, v: [-RAD, -RO, LONG / 2 + 3], from: 0 }]);
export const all: Drawing = whole("মূল ছবির রঙ", plan({ mid: true, discs: true, border: BORDER }));
export const reverie: HandbookProduct = {
  views: matViews("reverie", LONG, WIDE), parts: [basePart(middle, "মাঝের ওভাল: ৩৪ পাক"), basePart(disc, "একটি ছোট চাকতি: ১০ পাক"), borderPart, laid],
  rowTables: [baseTable(middle, "মাঝের ওভালের প্রতি পাক"), baseTable(disc, "চাকতির প্রতি পাক"), baseTable(border, "বাইরের কিনারার প্রতি পাক")], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(1.5, false).map((q) => (q.title.startsWith("আলোতে") ? { title: "ওভাল, চাকতি ও কিনারায় ফাঁক নেই", detail: "চাকতির মাঝের তিন কোনা ফাঁক নকশার অংশ" } : q)),
  unsure: [UNSURE.first, "ছবিতে চাকতি ২৮টির বেশি মনে হয়, দূরেরগুলো গোনা যায় না। এখানে এমন মাপ নেওয়া হয়েছে যাতে ২৮টি ঠিক গায়ে গায়ে বসে।", "রাগ বড় ও ভারী। শেষ পাকে প্রায় ৩০ সেমি কাজ মেশিনের বাঁ পাশে থাকবে।", UNSURE.slip, UNSURE.ten, UNSURE.sums],
  steps: ["মাঝের ওভালের শুরু", "মাঝের ওভাল শেষ", "একটি ছোট চাকতি", "ওভালের চারপাশে চাকতি", "কিনারার প্রথম পাক", "শেষ করা রাগ"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const reverieAdjust = adjustOf(34, null);
