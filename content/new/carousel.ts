import { cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Cord, Drawing } from "../types";
import { matViews, only, times, UNSURE } from "./cot";
import { cordOn } from "./free";
import { num } from "./draw";
import { edge, part, pattern, ringsAt, sewn, sheetOf, spots, touching } from "./rug";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, rings, threadOf } from "./spec";

/** Carousel Disc-Edge Rug: a striped round middle in mustard and denim with sixteen discs around it. */
export const TURNS = 79, N = 16;
export const middle = base(0, Array.from({ length: 16 }, (_, i) => [i % 2 ? "denim" : "mustard", 4 + 5 * i] as [Cord, number]));
export const discD = base(0, [["denim", 19]]), discM = base(0, [["mustard", 19]]);
export const R = TURNS * 0.4, DISC = 15.2, TOTAL = 2 * (R + DISC);
/** Middle of each disc. The first one, at the back, is mustard. */
export const places = spots(0, R + DISC / 2, N);
export const marks = touching(places, DISC / 2);
const cord = cordTable([["মাঝের ডোরা গোল", amounts.base(middle)], ["ডেনিম নীল চাকতি, ৮টি", times(amounts.base(discD), 8)], ["মাস্টার্ড চাকতি, ৮টি", times(amounts.base(discM), 8)], ["ফিনিশিং ও জোড়া", only({ denim: 1, mustard: 1 })]]);
const { G, whole, zoom } = sheetOf(TOTAL, TOTAL);
export const region = G;
const even = places.filter((_, i) => i % 2 === 0), odd = places.filter((_, i) => i % 2);
export const plan = (o: { mid?: number; discs?: boolean }) => (o.discs ? ringsAt(discM, even) + ringsAt(discD, odd) : "") + (o.mid ? rings(part(middle, o.mid)) : "");
export const paper: Drawing = whole("কাগজের নকশা: মাঝের গোল, ১৬টি চাকতির জায়গা", pattern(0, [R, R + DISC]) + places.map(({ p }, i) => `<g transform="translate(${p[0].toFixed(2)} ${(-p[1]).toFixed(2)})"><circle r="${DISC / 2}" fill="none" stroke="#12303f" stroke-width="0.3"/>${num(0, 0, i + 1, 3.4)}</g>`).join(""), [{ t: `মাঝের গোল ${cm(2 * R)}`, h: [-R, R, TOTAL / 2 + 5], from: 0 }, { t: `পুরো ${cm(TOTAL)}`, h: [-TOTAL / 2, TOTAL / 2, TOTAL / 2 + 12], from: 0 }]);
export const laid: Drawing = whole("হলুদ ও নীল পালা করে", plan({ mid: TURNS, discs: true }));
export const joins: Drawing = zoom("লাল দাগ: গোলের সাথে একটি, পাশের চাকতির সাথে একটি করে জোড়া", [-17, -TOTAL / 2 - 0.6, 34, 24], plan({ mid: TURNS, discs: true }) + sewn(marks.inner, 1) + sewn(marks.side, 1));
export const stripes: Drawing = whole("প্রতি ৫ পাকে রঙ বদল", rings(middle) + cordOn(edge(0, 0.3).slice(0, 2), "mustard"), [{ t: cm(2 * R), h: [-R, R, TOTAL / 2 + 4], from: 0 }]);
export const carousel: HandbookProduct = {
  views: matViews("carousel", TOTAL),
  parts: [basePart(middle, "মাঝের গোল: ৭৯ পাক, ১৬টি ডোরা"), basePart(discD, "ডেনিম নীল চাকতি: ১৯ পাক"), basePart(discM, "মাস্টার্ড চাকতি: ১৯ পাক"), laid, joins],
  rowTables: [baseTable(middle, "মাঝের গোলের প্রতি পাক"), baseTable(discD, "চাকতির প্রতি পাক")], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(1, false).map((q) => (q.title.startsWith("আলোতে") ? { title: "গোল ও চাকতির ভেতরে ফাঁক নেই", detail: "চাকতির মাঝের তিন কোনা ফাঁক নকশার অংশ" } : q)),
  unsure: [UNSURE.first, "ছবিতে দুই রঙ পেঁচানো ডোরার মতো একসাথে ঘোরে। এক কর্ডের কয়েলে চওড়া পেঁচানো ডোরা করা যায় না, তাই এখানে পাশাপাশি গোল বেড়। একটু দূর থেকে প্রায় একই দেখায়।", "প্রতিটি চাকতি মাত্র তিন জায়গায় আটকানো। পা লাগলে খুলে যায় কি না, টেনে দেখতে হবে।", UNSURE.slip, UNSURE.ten, UNSURE.sums],
  steps: ["মাঝের গোলের শুরু", "ডোরা গোল, অর্ধেক", "পুরো ডোরা গোল", "একটি চাকতি", "চাকতি সাজানো", "চাকতির জোড়া", "শেষ করা রাগ"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const carouselAdjust = adjustOf(TURNS, null);
export const carouselArt = { ...laid, caption: "মূল ছবির রঙ" };
