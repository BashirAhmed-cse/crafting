import { bn, cm } from "@/lib/bn";
import type { HandbookProduct } from "../handbook";
import type { Drawing } from "../types";
import { matViews, only, UNSURE } from "./cot";
import { dash, type Pt } from "./draw";
import { cordOn, lenOf } from "./free";
import { along, band, drawBand, layOn, waves } from "./paths";
import { edge, part, pattern, sewn, sheetOf, type Spot } from "./rug";
import { adjustOf, amounts, base, basePart, baseTable, commonChecks, cordTable, drawing, rings, threadOf } from "./spec";

/** Riviera Wave Rug: a long solid oval, an open band of waves four cords wide, and a wide solid border. */
export const STRAIGHT = 60, CORDS = 4, N = 34;
export const middle = base(STRAIGHT, [["khaki", 33]]);
export const RI = 13.2, ZONE = 6, RO = RI + ZONE, BORDER = 27, RAD = RO + 0.4 * BORDER;
export const border = base(STRAIGHT, [["khaki", BORDER]], RO);
export const LONG = STRAIGHT + 2 * RAD, WIDE = 2 * RAD;
const line = edge(STRAIGHT, RI + ZONE / 2), high = ZONE - CORDS * 0.4;
export const PITCH = lenOf(line) / N;
/** Middle line of the band, one closed line. */
export const wave: Pt[] = (() => { const p = layOn(waves(N, PITCH, high).map(([x, y]) => [x, y - high / 2]), line); p[p.length - 1] = p[0]; return p; })();
export const waveCm = band(wave, CORDS, true).reduce((t, p) => t + lenOf(p), 0);
const bends = (k: number, side: number): Spot[] => Array.from({ length: N }, (_, i) => { const { p, u } = along(line, (i + k) * PITCH); return { p: [p[0] - u[1] * side * (ZONE / 2), p[1] + u[0] * side * (ZONE / 2)] as Pt, u }; });
export const marks = { inner: bends(0.75, -1), outer: bends(0.25, 1) };
const cord = cordTable([["মাঝের ওভাল", amounts.base(middle)], ["ঢেউয়ের ফিতা", only({ khaki: waveCm / 100 })], ["বাইরের কিনারা", amounts.base(border)], ["ফিনিশিং ও জোড়া", only({ khaki: 1.5 })]]);
const { whole, zoom } = sheetOf(LONG, WIDE);
export const plan = (o: { mid?: boolean; wave?: number; border?: number }) => (o.border ? rings(part(border, o.border)) : "") + (o.mid ? rings(middle) : "") + (o.wave ? band(wave, CORDS, true).slice(0, o.wave).map((p) => cordOn(p, "khaki")).join("") : "");
export const paper: Drawing = whole("কাগজের নকশা: তিনটি ওভাল, ৩৪টি ভাগ", pattern(STRAIGHT, [RI, RO, RAD], [{ n: N, from: RI, to: RO }]), [{ t: `মাঝের ওভাল ${cm(STRAIGHT + 2 * RI)}`, h: [-STRAIGHT / 2 - RI, STRAIGHT / 2 + RI, RAD + 5], from: 0 }, { t: `পুরো ${cm(LONG)}`, h: [-LONG / 2, LONG / 2, RAD + 12], from: 0 }, { t: `ঢেউয়ের জায়গা ${cm(ZONE)}`, v: [-RO, -RI, LONG / 2 + 3], from: 0 }]);
export const first: Drawing = whole("প্রথম কর্ডের এক পাক: ৩৪টি ঢেউ", plan({ mid: true, wave: 1 }));
export const wavePart: Drawing = whole("ঢেউয়ের ফিতা: চার কর্ড পাশাপাশি", plan({ wave: 4 }), [{ t: `চওড়া জায়গা ${cm(ZONE)}`, v: [-RO, -RI, LONG / 2 + 3], from: 0 }]);
export const oneWave: Drawing = drawing("দুটি ঢেউ: মাথা গোল, চার কর্ড গায়ে গায়ে", [-1.2, -high - 1.6, 2 * PITCH + 2.4, high + 3.2], dash(`M-1.2 0.8H${2 * PITCH + 1.2}M-1.2 ${-high - 0.8}H${2 * PITCH + 1.2}`, 0.1) + drawBand(waves(2, PITCH, high), CORDS, "khaki"), [{ t: `ঢেউ থেকে ঢেউ ${cm(PITCH)}`, h: [PITCH / 4, PITCH * 1.25, 2.8], from: -high }, { t: cm(ZONE), v: [-high - 0.8, 0.8, 2 * PITCH + 2.6], from: 2 * PITCH }]);
const Z: [number, number, number, number] = [26, -31, 35, 27];
export const inner: Drawing = zoom("লাল দাগ: ভেতরের ৩৪টি বাঁক ওভালে আটকানো", Z, plan({ mid: true, wave: 4 }) + sewn(marks.inner, 0.8));
export const outer: Drawing = zoom("কিনারার প্রথম পাক প্রতিটি বাইরের বাঁক ধরে", Z, plan({ mid: true, wave: 4, border: 1 }) + sewn(marks.outer, 0.8));
export const borderPart: Drawing = whole("বাইরের কিনারা: ২৭ পাক", rings(border), [{ t: cm(LONG), h: [-LONG / 2, LONG / 2, RAD + 5], from: 0 }, { t: `চওড়া ${cm(BORDER * 0.4)}`, v: [-RAD, -RO, LONG / 2 + 3], from: 0 }]);
export const all: Drawing = whole("মূল ছবির রঙ", plan({ mid: true, wave: 4, border: BORDER }));
export const riviera: HandbookProduct = {
  views: matViews("riviera", LONG, WIDE), parts: [basePart(middle, "মাঝের ওভাল: ৩৩ পাক"), wavePart, borderPart, oneWave],
  rowTables: [baseTable(middle, "মাঝের ওভালের প্রতি পাক"), baseTable(border, "বাইরের কিনারার প্রতি পাক")], cordTable: cord, threadM: threadOf(cord), quality: commonChecks(1.5, false).map((q) => (q.title.startsWith("আলোতে") ? { title: "ওভাল ও কিনারায় ফাঁক নেই", detail: "ঢেউয়ের পাশের তিন কোনা ফাঁক নকশার অংশ" } : q)),
  unsure: [UNSURE.first, `ছবিতে দূরের মাথার ঢেউ ভালো গোনা যায় না। সমান মাপে ${bn(N)}টি ধরা হয়েছে। ছবির ঢেউ হাতে বসানো, তাই একটু অসমান; আমরা সমান রাখছি।`, `ঢেউয়ের সবচেয়ে ভেতরের কর্ড প্রায় ${cm(PITCH / 4 - 0.6)} ব্যাসার্ধে ঘোরে। এত ছোট বাঁকে কর্ড কুঁচকে যায় কি না, নমুনায় দেখতে হবে।`, "রাগ বড় ও ভারী। শেষ পাকে প্রায় ৩০ সেমি কাজ মেশিনের বাঁ পাশে থাকবে।", UNSURE.slip, UNSURE.ten, UNSURE.sums],
  steps: ["মাঝের ওভালের শুরু", "মাঝের ওভাল শেষ", "প্রথম কর্ডের ঢেউ", "চার কর্ডের ঢেউ", "কিনারার প্রথম পাক", "শেষ করা রাগ"].map((title, i) => ({ title, fields: [], frame: i + 1 })),
};
export const rivieraAdjust = adjustOf(33, null);
