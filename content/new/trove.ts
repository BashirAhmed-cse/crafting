import type { HandbookProduct } from "../handbook";
import { handCm, handPart, only, UNSURE, vesselArt, vesselViews, type Hand } from "./cot";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, leaningWall, threadOf, wallPart, wallTable } from "./spec";

/** Trove Roll Basket: a narrow oval for three rolls in a row, with a small handle on each end. */
export const ROWS = 22;
export const troveBase = base(24, [["stone", 17]]);
export const troveWall = leaningWall(troveBase, [["stone", ROWS]], 0);
export const HAND: Hand = { span: 6, depth: 3, above: 3.6, rows: 3, cord: "caramel" };
const cord = cordTable([["তলা", amounts.base(troveBase)], ["বডি (দেয়াল)", amounts.wall(troveWall)], ["দুই হাতল", only({ caramel: (2 * handCm(HAND)) / 100 })], ["ফিনিশিং ও জোড়া", only({ stone: 0.4, caramel: 0.3 })]]);
export const trove: HandbookProduct = {
  views: vesselViews("trove", troveBase, troveWall, { above: HAND.above + 0.6, wide: 1 }),
  parts: [basePart(troveBase, "তলা: ১৭ পাক"), wallPart(troveBase, troveWall, "দেয়াল: ২২ সারি, এর মধ্যে নতুন ২১ সারি"), handPart(HAND, "পাশের হাতল: ৩ সারি")],
  rowTables: [baseTable(troveBase), wallTable(troveWall)], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(0.5, true),
  unsure: [UNSURE.first, "টয়লেট রোলের মাপ সব কোম্পানির এক নয়। আপনার রোলের ব্যাস আগে মাপুন।", UNSURE.ten, "গোল মাথায় হাতল বসাতে মেশিনের ফুট নাও ঢুকতে পারে। তখন হাতে সেলাই করবেন।", UNSURE.sums],
  steps: [{ title: "সরু ওভাল তলার শুরু", fields: [], frame: 1 }, { title: "পুরো তলা, ১৭ পাক", fields: [], frame: 2 }, { title: "তলা থেকে দেয়াল ওঠা", fields: [], frame: 3 }, { title: "দেয়াল মাঝামাঝি, কোণ যাচাই", fields: [], frame: 4 }, { title: "দেয়াল শেষ", fields: [], frame: 5 }, { title: "ছোট হাতল, সমতল অবস্থায়", fields: [], frame: 6 }, { title: "গোল মাথায় হাতল বসানো", fields: [], frame: 7 }, { title: "তিনটি রোলসহ ঝুড়ি", fields: [], frame: 8 }],
};
export const troveAdjust = adjustOf(17, ROWS);
export const troveArt = vesselArt(troveBase, troveWall);
