import type { HandbookProduct } from "../handbook";
import { matViews, only, UNSURE } from "./cot";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, rings, threadOf } from "./spec";

/** Solstice Bedside Runner: one long oval coil, tan in the middle, with cream and tan bands. */
export const LONG = 110, WIDE = 40;
export const mat = base(70, [["tan", 22], ["ivory", 30], ["tan", 33], ["ivory", 38], ["tan", 43], ["ivory", 50]]);
const cord = cordTable([["ম্যাট", amounts.base(mat)], ["ফিনিশিং ও জোড়া", only({ ivory: 0.6, tan: 0.6 })]]);
export const solstice: HandbookProduct = {
  views: matViews("solstice", LONG, WIDE), parts: [basePart(mat, "পুরো রানার: ৫০ পাক, ছয়টি রঙের ভাগ")], rowTables: [baseTable(mat, "রানারের প্রতি পাক")], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(1, false),
  unsure: [UNSURE.first, UNSURE.ten, "লম্বা ওভালে মাথার দিকে ঢেউ ওঠার ঝুঁকি আছে। প্রতি ৫ পাকে টেবিলে শুইয়ে দেখতে হবে।", UNSURE.slip, UNSURE.sums],
  steps: [{ title: "সোজা কর্ডের চারপাশে প্রথম পাক", fields: [], frame: 1 }, { title: "বালি-বাদামি মাঝের অংশ", fields: [], frame: 2 }, { title: "সাদা চওড়া বেড়", fields: [], frame: 3 }, { title: "বাইরের বেড় ও শেষ সাদা কিনারা", fields: [], frame: 4 }, { title: "শেষ করা রানার", fields: [], frame: 5 }],
};
export const solsticeAdjust = adjustOf(50, null);
export const solsticeArt = drawing("মূল ছবির রঙ", [-LONG / 2, -WIDE / 2, LONG, WIDE], rings(mat), []);
