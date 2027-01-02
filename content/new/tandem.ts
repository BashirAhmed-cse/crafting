import { cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { archOf, capCut, only, r1, strapCm, UNSURE, type Strap } from "./cot";
import { stripPlanOf } from "./free";
import { view } from "./round";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, leaningWall, rings, threadOf, wallPart, wallTable } from "./spec";

/** Tandem Lidded Boxes: a long oval box and a round one, each with a lid that fits over the outside. Sizes are written on the photo. */
export const boxBase = base(15, [["straw", 23]]), boxWall = leaningWall(boxBase, [["straw", 24]], 0);
export const lid = base(15, [["straw", 25]]), lidWall = leaningWall(lid, [["straw", 10]], 0);
export const roundBase = base(0, [["straw", 28]]), roundWall = leaningWall(roundBase, [["straw", 19]], 0);
export const roundLid = base(0, [["straw", 30]]), roundLidWall = leaningWall(roundLid, [["straw", 8]], 0);
export const STRAP: Strap = { len: 15, rows: 3, foot: 2.5, gap: 8.5, cord: "coffee" };
export const ROUND_STRAP: Strap = { ...STRAP, gap: 7 };
const cord = cordTable([
  ["তলা (লম্বা বাক্স)", amounts.base(boxBase)], ["দেয়াল (লম্বা বাক্স)", amounts.wall(boxWall)], ["লম্বা ঢাকনার ওপর", amounts.base(lid)], ["লম্বা ঢাকনার কিনারা", amounts.wall(lidWall)],
  ["গোল বাক্সের তলা", amounts.base(roundBase)], ["গোল বাক্সের দেয়াল", amounts.wall(roundWall)], ["গোল ঢাকনার ওপর", amounts.base(roundLid)], ["গোল ঢাকনার কিনারা", amounts.wall(roundLidWall)],
  ["দুই বহন-ফিতা", only({ coffee: (2 * strapCm(STRAP)) / 100 })], ["ফিনিশিং ও জোড়া", only({ straw: 1.2, coffee: 0.2 })],
]);
/** Where the two boxes stand in the pictures. */
export const AT = { box: -13.5, round: 18.5 };
const up = 10 + archOf(ROUND_STRAP).high + 1;
export const regions = { front: r1([-32, -up, 63.5, up + 0.6]), side: r1([-11, -up, 22, up + 0.6]), top: r1([-32, -12.6, 63.5, 25.2]), bottom: r1([-31.5, -12.6, 63.5, 25.2]) };
const w = (x: number, l: number): [number, number] => [x - l / 2, x + l / 2];
export const tandem: HandbookProduct = {
  views: [
    view("tandem", "front", "সামনে থেকে, দুই বাক্স ঢাকনাসহ", regions.front, [{ t: "৩৫ সেমি", h: [...w(AT.box, 35), 3.6], from: 0 }, { t: "২৪ সেমি", h: [...w(AT.round, 24), 3.6], from: 0 }, { t: "১০ সেমি", v: [0, -10, -35], from: -31 }, { t: "৮ সেমি", v: [0, -8, 33.5], from: 30.5 }]),
    view("tandem", "side", "লম্বা বাক্স, পাশে থেকে", regions.side, [{ t: "২০ সেমি", h: [-10, 10, 1.6], from: 0 }]),
    view("tandem", "top", "উপরে থেকে", regions.top, [{ t: "২০ সেমি", v: [-10, 10, -35], from: -31 }, { t: "ব্যাস ২৪ সেমি", h: [...w(AT.round, 24), 15.5], from: 0 }]),
    view("tandem", "bottom", "নিচে থেকে", regions.bottom, []),
  ],
  parts: [
    basePart(boxBase, "লম্বা বাক্সের তলা: ২৩ পাক"), wallPart(boxBase, boxWall, "লম্বা বাক্সের দেয়াল: ২৪ সারি"), wallPart(lid, lidWall, "লম্বা ঢাকনার কিনারা, উল্টো করে: ১০ সারি"),
    wallPart(roundBase, roundWall, "গোল বাক্সের দেয়াল: ১৯ সারি"), wallPart(roundLid, roundLidWall, "গোল ঢাকনার কিনারা, উল্টো করে: ৮ সারি"), stripPlanOf(STRAP.len, STRAP.rows, STRAP.cord, "ঢাকনার বহন-ফিতা: ৩ সারি"),
  ],
  rowTables: [baseTable(boxBase, "লম্বা বাক্সের তলা, প্রতি পাক"), wallTable(boxWall, "লম্বা বাক্সের দেয়াল"), baseTable(lid, "লম্বা ঢাকনা, প্রতি পাক"), wallTable(lidWall, "লম্বা ঢাকনার কিনারা"), baseTable(roundBase, "গোল বাক্সের তলা, প্রতি পাক"), wallTable(roundWall, "গোল বাক্সের দেয়াল"), baseTable(roundLid, "গোল ঢাকনা, প্রতি পাক"), wallTable(roundLidWall, "গোল ঢাকনার কিনারা")],
  cordTable: cord, threadM: threadOf(cord), quality: commonChecks(0.3, true),
  unsure: ["এটি এখনো একবারও বানানো হয়নি। বাইরের মাপ ছবিতে লেখা, ভেতরের মাপ ও সারি আমাদের হিসাব।", "ঢাকনা ও বাক্সের মাঝে প্রতি পাশে মাত্র ০.৪ সেমি ফাঁক ধরা। ঢাকনা আঁট বা ঢিলা হলে ঢাকনার পাক এক করে কম-বেশি করতে হবে।", "ছবির ফিতা চামড়ার, ধাতুর রিভেট দিয়ে আটকানো। এখানে কর্ডের ফিতা, সেলাই করে আটকানো।", UNSURE.ten, "ফিতা কত ওজন নিতে পারে জানা নেই। বাক্স নিচ থেকে ধরে তুলবেন।", UNSURE.sums],
  steps: [{ title: "ওভাল তলার শুরু", fields: [], frame: 1 }, { title: "ওভাল তলা, ২৩ পাক", fields: [], frame: 2 }, { title: "তলা থেকে দেয়াল ওঠা", fields: [], frame: 3 }, { title: "লম্বা বাক্স শেষ", fields: [], frame: 4 }, { title: "ঢাকনার নিচু কিনারা, ভেতর দিক ওপরে", fields: [], frame: 5 }, { title: "গোল বাক্স ও তার ঢাকনা", fields: [], frame: 6 }, { title: "ঢাকনায় ফিতা বসানো", fields: [], frame: 7 }, { title: "দুই বাক্স, একটির ঢাকনা খোলা", fields: [], frame: 8 }],
};
export const tandemAdjust = adjustOf(23, 24);
export const fitCut = capCut("straw", "straw", 3.6);
export const tandemArt: Drawing = drawing("মূল ছবির রঙ", [-31, -10, 61.5, 20], `<g transform="translate(${AT.box} 0)">${rings(lid)}</g><g transform="translate(${AT.round} 0)">${rings(roundLid)}</g>` + [AT.box, AT.round].map((x) => `<rect x="${x - 6.5}" y="-0.6" width="13" height="1.2" rx="0.4" fill="#6a4632"/>`).join(""), []);
/** Body and lid one above the other, both cut through the middle. */
export const gapPlan: Drawing = drawing("উপর থেকে: ঢাকনা বাইরে, বাক্স ভেতরে", [-17.5, -10, 35, 20], `${rings(lid)}<g opacity="0.96">${rings({ ...boxBase, segs: [{ cord: "ivory", from: 1, to: 23 }] })}</g>`, [{ t: `ঢাকনা ${cm(35)}`, h: [-17.5, 17.5, 12.5], from: 0 }, { t: `বাক্স ${cm(33.4)}`, h: [-16.7, 16.7, -12.5], from: 0 }]);
