import type { HandbookProduct } from "../handbook";
import { handCm, handPart, only, UNSURE, vesselArt, vesselViews, type Hand } from "./cot";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, leaningWall, threadOf, wallPart, wallTable } from "./spec";

/** Lofty Laundry Basket: a tall straight tube with two tall loops on the rim. */
export const ROWS = 95;
export const loftyBase = base(0, [["tan", 38]]);
export const loftyWall = leaningWall(loftyBase, [["tan", ROWS]], 0);
export const HAND: Hand = { span: 9, depth: 7, above: 9, rows: 4, cord: "tan" };
const cord = cordTable([["তলা", amounts.base(loftyBase)], ["বডি (দেয়াল)", amounts.wall(loftyWall)], ["দুই হ্যান্ডেল", only({ tan: (2 * handCm(HAND)) / 100 })], ["ফিনিশিং ও জোড়া", only({ tan: 1.2 })]]);
export const lofty: HandbookProduct = {
  views: vesselViews("lofty", loftyBase, loftyWall, { above: HAND.above + 0.8, wide: 1 }),
  parts: [basePart(loftyBase, "তলা: ৩৮ পাক"), wallPart(loftyBase, loftyWall, "দেয়াল: ৯৫ সারি, এর মধ্যে নতুন ৯৪ সারি"), handPart(HAND, "হ্যান্ডেল: ৪ সারি")],
  rowTables: [baseTable(loftyBase), wallTable(loftyWall)], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(1, true),
  unsure: [UNSURE.first, UNSURE.ten, "৩৮ সেমি উঁচু দেয়াল নিজে খাড়া থাকবে কি না জানা নেই। নরম হলে খালি অবস্থায় মুখ ভাঁজ হতে পারে।", UNSURE.load, UNSURE.sums],
  steps: [{ title: "গোল তলার শুরু", fields: [], frame: 1 }, { title: "পুরো তলা, ৩৮ পাক", fields: [], frame: 2 }, { title: "তলা থেকে খাড়া দেয়াল", fields: [], frame: 3 }, { title: "দেয়ালের প্রথম ১২ সারি", fields: [], frame: 4 }, { title: "দেয়াল শেষ, ৯৫ সারি", fields: [], frame: 5 }, { title: "লম্বা হ্যান্ডেল, সমতল অবস্থায়", fields: [], frame: 6 }, { title: "হ্যান্ডেল দেয়ালের বাইরে", fields: [], frame: 7 }, { title: "শেষ করা ঝুড়ি", fields: [], frame: 8 }],
};
export const loftyAdjust = adjustOf(38, ROWS);
export const loftyArt = vesselArt(loftyBase, loftyWall, HAND);
