import { bn, cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { matViews, only, times, UNSURE } from "./cot";
import { num, type Pt } from "./draw";
import { cordOn, lenOf, near, polar } from "./free";
import { part, pattern, ringsAt, sewn, sheetOf, spots, touching, type Spot } from "./rug";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, rings, threadOf } from "./spec";

/** Halcyon Lattice Disc Rug: centre, crossed open ring, solid ring, ring of discs, wide border. */
export const middle = base(0, [["tan", 22]]), R1 = 8.8, R2 = 12.4;
export const ring = base(0, [["tan", 38]], R2), R3 = 27.6;
export const disc = base(0, [["tan", 12]]), DISC = 9.6, N = 21, R4 = R3 + DISC;
export const border = base(0, [["tan", 32]], R4), RAD = 50, TOTAL = 2 * RAD;
/** Waves in one lap of the lattice. Two laps, the second half a wave further, cross 28 times. */
export const WAVES = 14;
const lap = (k: 0 | 1): Pt[] => Array.from({ length: WAVES * 40 }, (_, i) => { const t = (i / (WAVES * 40)) * 360, c = Math.cos((t * WAVES * Math.PI) / 180 + k * Math.PI); return polar(10.6 + 1.6 * c * (1.25 - 0.25 * c * c), 90 - t); });
export const laps = [lap(0), lap(1)];
export const lapCm = lenOf([...laps[0], laps[0][0]]);
const at = (r: number, n: number, turn: number): Spot[] => Array.from({ length: n }, (_, i) => { const g = 90 - (i * 360) / n - turn; return { p: polar(r, g), u: polar(1, g - 90) }; });
const STEP = 360 / WAVES / 2;
export const heads = { inner: at(R1, WAVES * 2, 0), outer: at(R2, WAVES * 2, 0) };
export const crossings = at(10.6, WAVES * 2, STEP / 2);
export const places = spots(0, R3 + DISC / 2, N);
export const marks = touching(places, DISC / 2);
const cord = cordTable([["মাঝের গোল", amounts.base(middle)], ["জালির কর্ড", only({ tan: (2 * lapCm) / 100 })], ["ভরাট বেড়", amounts.base(ring)], ["ছোট চাকতি, ২১টি", times(amounts.base(disc), N)], ["বাইরের কিনারা", amounts.base(border)], ["ফিনিশিং ও জোড়া", only({ tan: 2 })]]);
const { whole } = sheetOf(TOTAL, TOTAL);
export const plan = (o: { mid?: boolean; laps?: number; ring?: number; discs?: boolean; border?: number }) => (o.border ? rings(part(border, o.border)) : "") + (o.discs ? ringsAt(disc, places) : "") + (o.ring ? rings(part(ring, o.ring)) : "") + (o.mid ? rings(middle) : "") + laps.slice(0, o.laps ?? 0).map((l) => cordOn([...l, l[0]], "tan")).join("");
export const paper: Drawing = whole("কাগজের নকশা: পাঁচটি গোল দাগ", pattern(0, [R1, R2, R3, R4, RAD], [{ n: WAVES * 2, from: R1, to: R2 }]) + places.map(({ p }, i) => num(p[0], -p[1], i + 1, 2.7)).join(""), [{ t: `মাঝের গোল ${cm(2 * R1)}`, h: [-R1, R1, RAD + 5], from: 0 }, { t: `ভরাট বেড় ${cm(2 * R3)}`, h: [-R3, R3, RAD + 12], from: 0 }, { t: `পুরো ${cm(TOTAL)}`, h: [-RAD, RAD, RAD + 19], from: 0 }]);
const close = (caption: string, s: string) => near(caption, [-13.6, -13.6, 27.2, 27.2], s);
export const lap1: Drawing = close("প্রথম পাক: ১৪টি ঢেউ", plan({ mid: true, laps: 1 }));
export const lap2: Drawing = close("দ্বিতীয় পাক আধা ঢেউ সরে, প্রথমটির ওপর দিয়ে", plan({ mid: true, laps: 2 }) + sewn(crossings, 0.5));
export const lapSew: Drawing = close("লাল দাগ: ভেতরের ২৮টি জোড়া", plan({ mid: true, laps: 2 }) + sewn(heads.inner.filter((_, i) => i % 1 === 0), 0.5));
export const ringFirst: Drawing = near("ভরাট বেড়ের প্রথম পাক জালির মাথায়", [-14.6, -14.6, 29.2, 29.2], plan({ mid: true, laps: 2, ring: 1 }).replace(/fill="#fff" stroke="#12303f" stroke-width="0.08"/, 'fill="none"') + sewn(heads.outer, 0.5));
export const laid: Drawing = whole("২১টি চাকতি ভরাট বেড় ঘিরে", plan({ mid: true, laps: 2, ring: 38, discs: true }));
const Z: [number, number, number, number] = [-17, -41, 34, 24];
export const inner: Drawing = near("লাল দাগ: বেড়ের সাথে একটি, পাশের চাকতির সাথে একটি জোড়া", Z, plan({ ring: 38, discs: true }) + sewn(marks.inner, 0.8) + sewn(marks.side, 0.6));
export const outer: Drawing = near("কিনারার প্রথম পাক প্রতিটি চাকতির মাথা ধরে", Z, plan({ ring: 38, discs: true, border: 1 }) + sewn(marks.outer, 0.8));
export const latticePart: Drawing = close("জালি: এক কর্ডের দুই পাক", plan({ laps: 2 }));
export const ringPart: Drawing = whole("ভরাট বেড়: ৩৮ পাক", rings(ring), [{ t: cm(2 * R3), h: [-R3, R3, RAD + 5], from: 0 }]);
export const borderPart: Drawing = whole("বাইরের কিনারা: ৩২ পাক", rings(border), [{ t: cm(TOTAL), h: [-RAD, RAD, RAD + 5], from: 0 }]);
export const all: Drawing = whole("মূল ছবির রঙ", plan({ mid: true, laps: 2, ring: 38, discs: true, border: 32 }));
export const halcyon: HandbookProduct = {
  views: matViews("halcyon", TOTAL), parts: [basePart(middle, "মাঝের গোল: ২২ পাক"), latticePart, ringPart, basePart(disc, "একটি চাকতি: ১২ পাক"), borderPart, laid],
  rowTables: [baseTable(middle, "মাঝের গোলের প্রতি পাক"), baseTable(ring, "ভরাট বেড়ের প্রতি পাক"), baseTable(disc, "চাকতির প্রতি পাক"), baseTable(border, "বাইরের কিনারার প্রতি পাক")], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(1.5, false).map((q) => (q.title.startsWith("আলোতে") ? { title: "গোল, বেড় ও কিনারায় ফাঁক নেই", detail: "জালি ও চাকতির মাঝের ফাঁক নকশার অংশ" } : q)),
  unsure: [UNSURE.first, `ছবিতে জালি আরও ঘন। ৪ মিমি কর্ড এত ছোট বাঁকে ভেঙে যায়, তাই এখানে প্রতি পাকে ${bn(WAVES)}টি ঢেউ।`, "জালির মোড়ে দুই কর্ড একটির ওপর আরেকটি। সেখানে রাগ ০.৮ সেমি পুরু, পায়ে লাগতে পারে।", "১০০ সেমি গোল রাগের অর্ধেক, ৫০ সেমি, মেশিনের বাঁ পাশে রাখতে হবে। পাশে বাড়তি টেবিল লাগবে।", UNSURE.slip, UNSURE.ten, UNSURE.sums],
  steps: ["মাঝের গোল", "জালির প্রথম পাক", "জালির দুই পাক", "ভরাট বেড়", "২১টি চাকতি", "কিনারার প্রথম পাক", "শেষ করা রাগ"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const halcyonAdjust = adjustOf(22, null);
