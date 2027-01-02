import { cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { archHigh, archMeters, archPlan, archRows, archSvg, archWide, bagRegions, bagViews, handCm, handPart, only, pressed, UNSURE, vesselArt, type Arch, type Hand } from "./cot";
import { dash, HEX } from "./draw";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, leaningWall, threadOf, topSize, wallPart, wallTable } from "./spec";

/** Meridian Flap Tote: a wide leaning bag, two arched handles inside the mouth and a long rounded flap from the back over the front. */
export const ROWS = 64, LEAN = 8, MOUTH = 9;
export const meridianBase = base(16, [["tan", 16]]);
export const meridianWall = leaningWall(meridianBase, [["tan", ROWS]], LEAN);
export const HAND: Hand = { span: 17.6, depth: 5, above: 16, rows: 4, cord: "tan" };
/** The open ends of the cords are on the back wall, the round end hangs in front. */
export const FLAP: Arch = { leg: 26, segs: [{ cord: "tan", from: 1, to: 18 }] };
export const BACK = 5, FRONT = archHigh(FLAP) - BACK - MOUTH, WIDE = archWide(FLAP);
const cord = cordTable([["তলা", amounts.base(meridianBase)], ["বডি (দেয়াল)", amounts.wall(meridianWall)], ["দুই হ্যান্ডেল", only({ tan: (2 * handCm(HAND)) / 100 })], ["ফ্ল্যাপ (ঢাকনা)", archMeters(FLAP)], ["ফিনিশিং ও জোড়া", only({ tan: 1.5 })]]);
export const PRESSED = pressed(meridianWall, MOUTH), HIGH = topSize(meridianBase, meridianWall).height;
export const meridianRegions = bagRegions(meridianBase, meridianWall, MOUTH, HAND.above + 0.8);
const SEW = "#a02c2c", INK = "#12303f", W = PRESSED.width;
/** Upper part of the back or the whole front, with the flap. */
export const flapPlan = (side: "back" | "front", stage: 0 | 1 | 2): Drawing => {
  const rows = side === "back" ? 22 : ROWS, down = side === "back" ? BACK : FRONT, k = WIDE / 2, cut = (W - 28.8) / 2 / ROWS;
  const wall = Array.from({ length: rows }, (_, i) => `<rect x="${(-W / 2 + i * cut).toFixed(2)}" y="${(0.4 * i).toFixed(2)}" width="${(W - 2 * i * cut).toFixed(2)}" height="0.4" fill="${HEX.tan}" fill-opacity="0.55" stroke="${INK}" stroke-opacity="0.22" stroke-width="0.05"/>`).join("");
  const shape = side === "back" ? `M${-k} -1.2V${down}H${k}V-1.2` : `M${-k} -1.2V${down - k}A${k} ${k} 0 0 0 ${k} ${down - k}V-1.2`;
  const cords = side === "back" ? Array.from({ length: 36 }, (_, i) => `<rect x="${(-k + 0.4 * i).toFixed(2)}" y="-1.2" width="0.4" height="${down + 1.2}" fill="${HEX.tan}" stroke="${INK}" stroke-opacity="0.5" stroke-width="0.05"/>`).join("") : "";
  const inner = stage ? (side === "front" ? `<g transform="translate(0 ${down}) scale(1 -1) translate(0 ${archHigh(FLAP)})"><clipPath id="mfp"><rect x="${-k}" y="${-archHigh(FLAP)}" width="${WIDE}" height="${down + 1.2}"/></clipPath><g clip-path="url(#mfp)">${archSvg(FLAP)}</g></g>` : cords) + `<path d="${shape}" fill="none" stroke="${INK}" stroke-width="0.16"/>` : dash(shape, 0.14);
  const sew = stage === 2 && side === "back" ? `<path d="M${-k + 0.3} 0.4H${k - 0.3}V${down - 0.4}H${-k + 0.3}ZM${-k + 0.3} ${down / 2}H${k - 0.3}" fill="none" stroke="${SEW}" stroke-width="0.24"/>` : stage === 2 ? `<rect x="-1.2" y="${down - 1}" width="2.4" height="3.2" rx="0.5" fill="#fff" fill-opacity="0.8" stroke="${SEW}" stroke-width="0.2" stroke-dasharray="0.5 0.35"/>` : "";
  return drawing(side === "back" ? "পেছনের দেয়ালের ওপরের অংশ" : stage === 2 ? "সামনে: লাল ঘর হলো ক্লিপ কিনলে তার জায়গা" : "সামনের দেয়াল ও ফ্ল্যাপ", [-W / 2, -1.6, W, 0.4 * rows + 1.8], wall + inner + sew, [{ t: cm(WIDE), h: [-k, k, -3.6], from: 0 }, { t: cm(down), v: [0, down, k + 3.4], from: k }]);
};
const line = `M5.4 ${BACK}V0Q5.1 -1.3 3.9 -1.3H-3.9Q-5.1 -1.3 -5.4 0L-4.4 ${FRONT}`;
export const flapSide: Drawing = drawing("পাশ থেকে: ফ্ল্যাপ পেছন থেকে মুখের ওপর দিয়ে সামনে", [-12, -3, 24, 27], `<path d="M-4.5 0L-4 24M4.5 0L4 24" stroke="${INK}" stroke-width="1"/><path d="M-4.5 0L-4 24M4.5 0L4 24" stroke="${HEX.tan}" stroke-width="0.76"/><path d="${line}" fill="none" stroke="${INK}" stroke-width="1"/><path d="${line}" fill="none" stroke="${HEX.tan}" stroke-width="0.76"/><text x="-7" y="22" font-size="1.3" text-anchor="end">সামনে</text><text x="6.4" y="22" font-size="1.3">পেছনে</text><path d="M4 0.8H6M4 2.6H6M4 4.4H6" stroke="${SEW}" stroke-width="0.26"/>`, [{ t: `পেছনে ${cm(BACK)}`, v: [0, BACK, 9], from: 6 }, { t: `সামনে ${cm(FRONT)}`, v: [0, FRONT, -9], from: -6 }, { t: `মুখ ${cm(MOUTH)}`, h: [-4.5, 4.5, -3], from: -1.4 }]);
export const meridian: HandbookProduct = {
  views: bagViews("meridian", meridianBase, meridianWall, MOUTH, HAND.above + 0.8),
  parts: [basePart(meridianBase, "তলা: ১৬ পাক"), wallPart(meridianBase, meridianWall, "দেয়াল: ৬৪ সারি, এর মধ্যে নতুন ৬৩ সারি"), handPart(HAND, "হ্যান্ডেল: ৪ সারি"), archPlan(FLAP, "ফ্ল্যাপ: ১৮টি U, সমতল অবস্থায়"), flapSide],
  rowTables: [baseTable(meridianBase), wallTable(meridianWall)], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(0.5, true),
  unsure: [UNSURE.first, "ছবিতে ফ্ল্যাপের মাথায় সোনালি ধাতুর ক্লিপ আছে। কোন ক্লিপ কর্ডের দেয়ালে টিকবে, এখনো ঠিক হয়নি। ক্লিপ ছাড়া ফ্ল্যাপ শুধু নিজের ওজনে ঢাকে, ব্যাগ আটকায় না।", "ছবিতে হ্যান্ডেলের পা কোথায় সেলাই করা দেখা যায় না। এখানে মুখের ভেতরে ধরা হয়েছে।", "চওড়া মুখ ভরা অবস্থায় বাইরে হেলে যেতে পারে।", UNSURE.ten, UNSURE.load, UNSURE.sums],
  steps: ["ওভাল তলার শুরু", "পুরো তলা, ১৬ পাক", "তলা থেকে দেয়াল ওঠা", "দেয়ালের প্রথম ২৪ সারি", "দেয়াল শেষ, ৬৪ সারি", "হ্যান্ডেল, সমতল অবস্থায়", "হ্যান্ডেল মুখের ভেতরে", "ফ্ল্যাপ, সমতল অবস্থায়", "ফ্ল্যাপ পেছনে বসানো", "শেষ করা ব্যাগ"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const meridianAdjust = adjustOf(16, ROWS);
export const meridianArt = vesselArt(meridianBase, meridianWall, HAND);
export const FLAP_ROWS = archRows(FLAP);
