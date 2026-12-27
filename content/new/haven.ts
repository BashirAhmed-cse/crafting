import type { HandbookProduct } from "../handbook";
import { adjustOf, amounts, base, basePart, baseTable, basketViews, commonChecks, cordTable, leaningWall, threadOf, wallPart, wallTable } from "./spec";

/** Haven Oval Basket: one oval base and one low wall that leans out a little. */
export const LEAN = 14;
export const havenBase = base(12, [["ivory", 20]]);
export const havenWall = leaningWall(havenBase, [["ivory", 17], ["mustard", 20]], LEAN);
const cord = cordTable([
  ["তলা", amounts.base(havenBase)],
  ["বডি (দেয়াল)", amounts.wall(havenWall)],
  ["ফিনিশিং ও জোড়া", { ivory: 0.2, mustard: 0.2, sky: 0 }],
]);
export const haven: HandbookProduct = {
  views: basketViews("haven", havenBase, havenWall),
  parts: [basePart(havenBase, "তলা: ২০ পাক"), wallPart(havenBase, havenWall, "দেয়াল: ২০ সারি, এর মধ্যে নতুন ১৯ সারি")],
  rowTables: [baseTable(havenBase), wallTable(havenWall)],
  cordTable: cord,
  threadM: threadOf(cord),
  quality: commonChecks(0.5, true),
  unsure: [
    "এই ঝুড়ি এখনো একবারও বানানো হয়নি। ছবিতে কোনো মাপ লেখা ছিল না, তাই সব মাপ আমাদের প্রস্তাব।",
    "১০ সারির চওড়া ৪.০ সেমি ধরা হয়েছে। আপনার মেশিনে অন্য রকম হলে পাক ও সারির সংখ্যা বদলাবে।",
    "দেয়াল অল্প হেলানো। হাতে ঠিক কোণ রাখা যায় কি না, তা চারপাশের মাপ দেখে বুঝতে হবে।",
    "কত ওজন রাখা যাবে তা পরীক্ষা হয়নি। আগে হালকা জিনিস রাখুন।",
    "সময়, কর্ড ও সুতা হিসাব করে বের করা, মেপে নয়।",
  ],
  steps: [
    { title: "সোজা কর্ড ঘুরিয়ে পাশে লাগানো", fields: [], frame: 1 },
    { title: "মাঝের প্রথম কয়েক পাক", fields: [], frame: 2 },
    { title: "পুরো ওভাল তলা, ২০ পাক", fields: [], frame: 3 },
    { title: "তলা থেকে দেয়াল ওঠা শুরু", fields: [], frame: 4 },
    { title: "পেছনে সাদা থেকে মাস্টার্ড", fields: [], frame: 5 },
    { title: "দেয়াল শেষের দিকে", fields: [], frame: 6 },
    { title: "মুখের কিনারা ও শেষ মাথা", fields: [], frame: 7 },
    { title: "শেষ করা ঝুড়ি", fields: [], frame: 8 },
  ],
};
export const havenAdjust = adjustOf(20, 20);
