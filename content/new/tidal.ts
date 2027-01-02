import { cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { bagRegions, bagViews, handCm, handPart, only, pressed, UNSURE, vesselArt, type Hand } from "./cot";
import { dash, HEX } from "./draw";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, leaningWall, rings, threadOf, topSize, wallPart, wallTable } from "./spec";

/** Tidal Three-Band Tote: an oval base, a leaning wall in three wide bands, long handles and a rounded tab over the mouth. */
export const ROWS = 72, LEAN = 6, MOUTH = 8;
export const tidalBase = base(16, [["forest", 13]]);
export const tidalWall = leaningWall(tidalBase, [["forest", 28], ["mint", 50], ["ivory", ROWS]], LEAN);
export const HAND: Hand = { span: 14, depth: 6, above: 22, rows: 4, cord: "ivory" };
export const tab = base(13, [["ivory", 6]]), TAB = { long: 17.8, wide: 4.8, back: 3 };
export const button = base(0, [["caramel", 4]]);
const cord = cordTable([
  ["তলা", amounts.base(tidalBase)], ["বডি (দেয়াল)", amounts.wall(tidalWall)], ["দুই হ্যান্ডেল", only({ ivory: (2 * handCm(HAND)) / 100 })], ["মুখের ফিতা (ট্যাব)", amounts.base(tab)], ["কর্ডের বোতাম", amounts.base(button)],
  ["ফিনিশিং ও জোড়া", only({ forest: 0.3, mint: 0.3, ivory: 0.8, caramel: 0.1 })],
]);
export const PRESSED = pressed(tidalWall, MOUTH), HIGH = topSize(tidalBase, tidalWall).height;
export const FRONT = TAB.long - TAB.back - MOUTH;
export const tidalRegions = bagRegions(tidalBase, tidalWall, MOUTH, HAND.above + 0.8);
/** The top of the bag from the front or the back, with the place of the tab. */
export const tabPlan = (side: "back" | "front", stage: 0 | 1 | 2): Drawing => {
  const w = TAB.wide, down = side === "back" ? TAB.back : FRONT, top = PRESSED.width / 2;
  const wall = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29].map((i) => `<rect x="${-top + i * 0.04}" y="${0.4 * i}" width="${2 * top - i * 0.08}" height="0.4" fill="${HEX[i < 22 ? "ivory" : "mint"]}" stroke="#12303f" stroke-opacity="0.25" stroke-width="0.05"/>`).join("");
  const shape = `M${-w / 2} -1V${down - w / 2}A${w / 2} ${w / 2} 0 0 0 ${w / 2} ${down - w / 2}V-1`;
  const inner = stage ? `<path d="${shape}" fill="${HEX.ivory}" stroke="#12303f" stroke-width="0.16"/>` + [0.4, 0.8, 1.2, 1.6, 2].map((d) => `<path d="M${-w / 2 + d} -1V${down - w / 2}A${w / 2 - d} ${w / 2 - d} 0 0 0 ${w / 2 - d} ${down - w / 2}V-1" fill="none" stroke="#12303f" stroke-width="0.07"/>`).join("") : dash(shape, 0.12);
  const sew = stage === 2 ? (side === "back" ? `<path d="M${-w / 2 + 0.3} 0.3H${w / 2 - 0.3}V${down - w / 2}A${w / 2 - 0.3} ${w / 2 - 0.3} 0 0 1 ${-w / 2 + 0.3} ${down - w / 2}Z" fill="none" stroke="#a02c2c" stroke-width="0.2"/>` : `<circle cy="${down - w / 2}" r="1.6" fill="${HEX.caramel}" stroke="#12303f" stroke-width="0.14"/><circle cy="${down - w / 2}" r="0.9" fill="none" stroke="#12303f" stroke-width="0.08"/>`) : "";
  return drawing(side === "back" ? "পেছনের দেয়ালের ওপরের অংশ" : "সামনের দেয়ালের ওপরের অংশ", [-top, -1.4, 2 * top, 13.4], wall + inner + sew, [{ t: cm(w), h: [-w / 2, w / 2, -2.4], from: 0 }, { t: cm(down), v: [0, down, w / 2 + 2], from: w / 2 }]);
};
export const tabSide: Drawing = drawing("পাশ থেকে: ট্যাব পেছন থেকে মুখের ওপর দিয়ে সামনে", [-9, -3, 18, 15], `<path d="M-4 0L-4.6 11M4 0L4.6 11" stroke="${HEX.ivory}" stroke-width="0.9"/><path d="M-4.45 0L-5.05 11M-3.55 0L-4.15 11M4.45 0L5.05 11M3.55 0L4.15 11" stroke="#12303f" stroke-width="0.1"/><path d="M4.9 ${TAB.back}V0Q4.6 -1 3.6 -1H-3.6Q-4.6 -1 -4.9 0V${FRONT}" fill="none" stroke="#12303f" stroke-width="0.9"/><path d="M4.9 ${TAB.back}V0Q4.6 -1 3.6 -1H-3.6Q-4.6 -1 -4.9 0V${FRONT}" fill="none" stroke="${HEX.ivory}" stroke-width="0.66"/><text x="-6.4" y="10" font-size="1" text-anchor="end">সামনে</text><text x="6.4" y="10" font-size="1">পেছনে</text><path d="M4.4 0.9H5.4M4.4 2.1H5.4" stroke="#a02c2c" stroke-width="0.22"/>`, [{ t: `পেছনে ${cm(TAB.back)}`, v: [0, TAB.back, 7.4], from: 5.4 }, { t: `সামনে ${cm(FRONT)}`, v: [0, FRONT, -7.6], from: -5.4 }]);
export const tidal: HandbookProduct = {
  views: bagViews("tidal", tidalBase, tidalWall, MOUTH, HAND.above + 0.8),
  parts: [basePart(tidalBase, "তলা: ১৩ পাক"), wallPart(tidalBase, tidalWall, "দেয়াল সমতল করে: ৭২ সারি, তিন রঙ"), handPart(HAND, "হ্যান্ডেল: ৪ সারি"), basePart(tab, "মুখের ট্যাব: ৬ পাক"), basePart(button, "কর্ডের বোতাম: ৪ পাক")],
  rowTables: [baseTable(tidalBase), wallTable(tidalWall)], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(0.5, true),
  unsure: [UNSURE.first, "ট্যাব আর বোতাম শুধু দেখতে বন্ধের মতো। এটি ব্যাগ সত্যি বন্ধ রাখে না। চাইলে ভেতরে চুম্বকের বোতাম লাগিয়ে পরীক্ষা করতে হবে।", "ছবির বোতাম তামার রঙের ধাতু। এখানে ক্যারামেল কর্ডের গোল চাকতি। ধাতুরটি চাইলে আলাদা কিনতে হবে।", "ব্যাগের গভীরতা মেশিনের ফুটের নিচে কতটা ঘোরে তা আগে দেখে নিন।", UNSURE.ten, UNSURE.load, UNSURE.sums],
  steps: [{ title: "ওভাল তলার শুরু", fields: [], frame: 1 }, { title: "পুরো তলা, ১৩ পাক", fields: [], frame: 2 }, { title: "তলা থেকে দেয়াল ওঠা", fields: [], frame: 3 }, { title: "গাঢ় সবুজ থেকে মিন্ট", fields: [], frame: 4 }, { title: "তিন রঙের দেয়াল শেষ", fields: [], frame: 5 }, { title: "লম্বা হ্যান্ডেল, সমতল অবস্থায়", fields: [], frame: 6 }, { title: "হ্যান্ডেল বসানো, মুখ চাপা", fields: [], frame: 7 }, { title: "ট্যাব ও বোতামসহ শেষ ব্যাগ", fields: [], frame: 8 }],
};
export const tidalAdjust = adjustOf(13, ROWS);
export const tidalArt = vesselArt(tidalBase, tidalWall, HAND);
export const tabRings = rings(tab);
